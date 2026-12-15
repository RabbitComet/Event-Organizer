export default function FormField({ label, name, error, as: Tag = "input", children, ...rest }) {
  const id = `field-${name}`;
  const errId = `${id}-error`;
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Tag
        id={id}
        name={name}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={error ? errId : undefined}
        {...rest}
      >
        {children}
      </Tag>
      {error && <p id={errId} className="field-error">{error}</p>}
    </div>
  );
}
