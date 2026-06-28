import { ArrowRight } from "lucide-react";

export function Button({ children, href = "#", variant = "primary", className = "" }) {
  return (
    <a className={`btn btn--${variant} magnetic ${className}`} href={href}>
      <span className="btn__label">{children}</span>
      <span className="btn__icon" aria-hidden="true">
        <ArrowRight size={20} strokeWidth={2.2} />
      </span>
    </a>
  );
}
