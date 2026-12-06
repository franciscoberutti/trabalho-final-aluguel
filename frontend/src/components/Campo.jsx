export default function Campo({ label, ajuda, className, ...input }) {
  const idAjuda = ajuda ? 'ajuda-' + input.name : undefined;
  return (
    <label className={className}>
      {label}
      <input aria-describedby={idAjuda} {...input} />
      {ajuda && <small id={idAjuda}>{ajuda}</small>}
    </label>
  );
}
