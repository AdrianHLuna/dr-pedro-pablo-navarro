interface SpineAxisMotifProps {
  className?: string;
  tone?: "ink" | "primary";
}

/**
 * Motivo de marca "Eje Vertebral": reinterpreta la columna del logo real
 * como un diagrama de medición técnica (al estilo del ángulo de Cobb que
 * se usa en la práctica real para medir curvatura espinal) — no un ícono
 * de columna literal ni un blob orgánico. La línea central se dibuja con
 * `stroke-dashoffset` al entrar en viewport; las marcas de nivel y el
 * ángulo laten a ritmos independientes vía `tick-pulse`.
 */
export default function SpineAxisMotif({ className = "", tone = "ink" }: SpineAxisMotifProps) {
  const stroke = tone === "primary" ? "var(--primary)" : "var(--ink)";

  return (
    <svg
      viewBox="0 0 160 360"
      fill="none"
      className={className}
      style={{ ["--spine-length" as string]: 560 }}
      aria-hidden="true"
    >
      <path
        d="M80 8 C40 50 118 95 80 140 C42 185 118 230 80 275 C42 320 118 345 90 352"
        stroke={stroke}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="560"
        style={{ animation: "spine-axis-draw 1.6s ease-out forwards" }}
      />
      {[
        { y: 45, x1: 28, x2: 56 },
        { y: 118, x1: 96, x2: 124 },
        { y: 183, x1: 24, x2: 52 },
        { y: 253, x1: 94, x2: 122 },
        { y: 318, x1: 30, x2: 58 },
      ].map((tick, i) => (
        <line
          key={tick.y}
          x1={tick.x1}
          y1={tick.y}
          x2={tick.x2}
          y2={tick.y}
          stroke={stroke}
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.55"
          style={{ animation: `tick-pulse ${2.4 + i * 0.3}s ease-in-out ${i * 0.4}s infinite` }}
        />
      ))}
      {/* Indicador de ángulo, evocando una medición tipo Cobb entre dos niveles */}
      <path
        d="M56 118 L18 100 M124 253 L146 272"
        stroke={stroke}
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.4"
      />
    </svg>
  );
}
