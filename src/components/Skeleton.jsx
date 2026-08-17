export default function Skeleton({ variant = "card" }) {
  return (
    <div className={`skeleton skeleton-${variant}`} aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}
