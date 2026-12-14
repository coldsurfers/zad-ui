declare module 'virtual:zad-props' {
  const props: Record<string, import('./props-plugin').PropsTable | undefined>
  export default props
}
