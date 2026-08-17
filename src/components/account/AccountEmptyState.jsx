import { Link } from "react-router-dom";

export default function AccountEmptyState({
  icon: Icon,
  title,
  children,
  action,
  to,
  onClick,
}) {
  return (
    <div className="account-empty">
      {Icon && <Icon aria-hidden="true" />}
      <h2>{title}</h2>
      <p>{children}</p>
      {to ? (
        <Link className="button button-dark" to={to}>
          {action}
        </Link>
      ) : (
        <button className="button button-dark" onClick={onClick}>
          {action}
        </button>
      )}
    </div>
  );
}
