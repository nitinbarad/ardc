export function Brand({ compact = false }) {
  return (
    <a className={`brand ${compact ? "brand--compact" : ""}`} href="#top" aria-label="ARDC home">
      <span className="brand__mark" aria-hidden="true">
        <span className="brand__letters">ARDC</span>
        <span className="brand__slash" />
      </span>
      <span className="brand__name">Australian Racing Drivers' Club</span>
    </a>
  );
}
