export function Loading({ text = "Loading…" }) {
  return <p role="status" className="state loading">{text}</p>;
}

export function ErrorBox({ message, onRetry }) {
  return (
    <div role="alert" className="state error">
      <p>{message}</p>
      {onRetry && <button onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function Empty({ title, children }) {
  return (
    <div className="state empty">
      <h2>{title}</h2>
      {children}
    </div>
  );
}
