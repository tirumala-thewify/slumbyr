import { useInView } from "../hooks/useInView";
export default function Reveal({
  children,
  className = "",
  direction = "up",
  delay = 0,
  as: Tag = "div",
  threshold = 0.15,
  rootMargin = "0px 0px -15% 0px",
}) {
  const [ref, visible] = useInView({ threshold, rootMargin });
  return (
    <Tag
      ref={ref}
      className={`reveal reveal-${direction} ${visible ? "is-visible" : ""} ${className}`}
      style={{ "--reveal-delay": `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
