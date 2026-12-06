export default function Painel({ compacto = false, children }) {
  return <section className={compacto ? 'painel compacto' : 'painel'}>{children}</section>;
}
