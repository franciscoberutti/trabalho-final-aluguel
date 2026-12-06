import Campo from '../Campo';

export default function CamposPessoais({ cliente }) {
  return (
    <div className="grade">
      <Campo label="Nome completo" name="nome" autoComplete="name" maxLength={120} defaultValue={cliente?.nome} required />
      <Campo label="E-mail" name="email" type="email" autoComplete="email" maxLength={254} defaultValue={cliente?.email} required />
      <Campo label="CPF" name="cpf" inputMode="numeric" maxLength={14} placeholder="000.000.000-00" defaultValue={cliente?.cpf} required />
      <Campo label="RG" name="rg" maxLength={30} defaultValue={cliente?.rg} required />
      <Campo label="Endereço" name="endereco" className="largura-total" autoComplete="street-address" maxLength={240} defaultValue={cliente?.endereco} required />
      <Campo label="Profissão" name="profissao" autoComplete="organization-title" maxLength={120} defaultValue={cliente?.profissao} required />
      {!cliente && (
        <Campo label="Senha" name="senha" type="password" autoComplete="new-password" minLength={8} maxLength={128} ajuda="Use pelo menos 8 caracteres." required />
      )}
    </div>
  );
}
