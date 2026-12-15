import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { diseases, doctor } from "@/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Información médica del sitio oficial del doctor";

export function generateStaticParams() {
  return diseases.map((d) => ({ slug: d.slug }));
}

export default async function OpengraphImage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  const logoData = readFileSync(join(process.cwd(), "public/brand/logo-icon.png"));
  const logoSrc = `data:image/png;base64,${logoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#f5f7fa",
          borderTop: "16px solid #0098fd",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 700, lineHeight: 1.1, color: "#011033" }}>
            {disease?.name}
          </div>
          <div style={{ display: "flex", fontSize: 28, marginTop: 24, color: "#4a5568" }}>
            {`${doctor.title} ${doctor.name} · ${doctor.specialty} · ${doctor.city}`}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={100} height={100} alt="" />
      </div>
    ),
    size
  );
}
