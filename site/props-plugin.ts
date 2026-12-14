import { dirname, relative } from 'node:path'
import ts from 'typescript'
import type { Plugin } from 'vite'

export type PropRow = { name: string; type: string; optional: boolean; doc: string }

/** 부품 하나의 Props 표. 이름 · 소스 폴더는 타입 선언에서 읽어 옮겨 적지 않는다. */
export type PropsTable = {
  rows: PropRow[]
  /** `ComponentProps<'div'>` 를 이어받으면 그 태그. 나머지 속성이 루트로 통과한다. */
  element?: string
  /** 레포 기준 부품 폴더(`packages/zad-ui/src/atoms/button`). */
  source: string
}

const flags =
  ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType

const oneLine = (node: ts.Node) => node.getText().replace(/\s+/g, ' ').replace(/^\| /, '')

/** 적힌 유니온 — 그 자리에 썼거나, 별칭 하나를 거쳐 썼거나. 선언 순서를 지키려고 노드를 쓴다. */
function writtenUnion(checker: ts.TypeChecker, node: ts.TypeNode | undefined) {
  if (!node) return undefined
  if (ts.isUnionTypeNode(node)) return node
  if (!ts.isTypeReferenceNode(node)) return undefined
  const symbol = checker.getSymbolAtLocation(node.typeName)
  const target =
    symbol && symbol.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(symbol) : symbol
  const declaration = target?.declarations?.[0]
  return declaration &&
    ts.isTypeAliasDeclaration(declaration) &&
    ts.isUnionTypeNode(declaration.type)
    ? declaration.type
    : undefined
}

/** 적힌 글자 그대로(`ReactNode` · `NavLink[]`). 글자 유니온만 별칭을 펼친다(`ButtonVariant` → `'primary' | 'outline' | 'text'`). */
function typeText(checker: ts.TypeChecker, prop: ts.Symbol, declaration: ts.Declaration) {
  const type = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, declaration))
  const node = ts.isPropertySignature(declaration) ? declaration.type : undefined
  const literals =
    type.isUnion() &&
    !(type.flags & ts.TypeFlags.Boolean) &&
    type.types.every((member) => member.isLiteral())
  if (literals) {
    const written = writtenUnion(checker, node)
    return written
      ? oneLine(written)
      : type.types.map((member) => checker.typeToString(member, undefined, flags)).join(' | ')
  }
  return node ? oneLine(node) : checker.typeToString(type, undefined, flags)
}

/**
 * 패키지 안에서 선언된 prop 만, 처음 나온 순서대로. 갈래가 둘인 타입(`{ month } | { time }`)은 갈래를 합친다 —
 * 한 갈래에만 있거나 다른 갈래에서 `never` 인 prop 은 선택이다.
 */
function ownRows(checker: ts.TypeChecker, type: ts.Type, packageRoot: string): PropRow[] {
  const shapes = type.isUnion() ? type.types : [type]
  const rows = new Map<string, { row?: PropRow; shapes: number }>()
  for (const shape of shapes) {
    for (const prop of checker.getPropertiesOfType(shape)) {
      const own = prop.declarations?.find((d) => d.getSourceFile().fileName.startsWith(packageRoot))
      if (!own) continue
      const entry = rows.get(prop.name) ?? { shapes: 0 }
      rows.set(prop.name, entry)
      const value = checker.getNonNullableType(checker.getTypeOfSymbolAtLocation(prop, own))
      if (value.flags & ts.TypeFlags.Never) continue
      entry.shapes += 1
      entry.row ??= {
        name: prop.name,
        type: typeText(checker, prop, own),
        optional: false,
        doc: ts.displayPartsToString(prop.getDocumentationComment(checker)),
      }
      if (prop.flags & ts.SymbolFlags.Optional) entry.row.optional = true
    }
  }
  return [...rows.values()].flatMap(({ row, shapes: present }) =>
    row ? [{ ...row, optional: row.optional || present < shapes.length }] : [],
  )
}

/** 진입점이 내보내는 `XxxProps` 마다 패키지 안에서 선언된 prop 만 뽑는다. React 가 주는 속성은 `element` 로 묶는다. */
export function extractProps(entry: string, repoRoot: string): Record<string, PropsTable> {
  const program = ts.createProgram([entry], {
    strict: true,
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    skipLibCheck: true,
  })
  const checker = program.getTypeChecker()
  const packageRoot = dirname(entry)
  const entryFile = program.getSourceFile(entry)
  const moduleSymbol = entryFile && checker.getSymbolAtLocation(entryFile)
  if (!moduleSymbol) throw new Error(`zad-props: ${entry} 를 열지 못했다`)

  const tables: Record<string, PropsTable> = {}
  for (const exported of checker.getExportsOfModule(moduleSymbol)) {
    if (!exported.name.endsWith('Props')) continue
    const symbol =
      exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported
    const declaration = symbol.declarations?.[0]
    if (!declaration || !ts.isTypeAliasDeclaration(declaration)) continue
    tables[exported.name.slice(0, -'Props'.length)] = {
      rows: ownRows(checker, checker.getDeclaredTypeOfSymbol(symbol), packageRoot),
      element: declaration.type.getText().match(/ComponentProps<'(\w+)'>/)?.[1],
      source: relative(repoRoot, dirname(declaration.getSourceFile().fileName)),
    }
  }
  return tables
}

const id = 'virtual:zad-props'

/** `import props from 'virtual:zad-props'` — 빌드할 때 타입을 읽어 Props 표를 낸다. */
export const zadProps = (entry: string, repoRoot: string): Plugin => ({
  name: 'zad-props',
  resolveId: (source) => (source === id ? `\0${id}` : undefined),
  load: (resolved) =>
    resolved === `\0${id}`
      ? `export default ${JSON.stringify(extractProps(entry, repoRoot))}`
      : undefined,
})
