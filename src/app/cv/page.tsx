import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CV | Sara Ferraa",
  description: "Download Sara Ferraa's CV: Software Engineer or ServiceNow / Consulting.",
  alternates: { canonical: "/cv" },
};

const CVS = [
  {
    label: "Software Engineer",
    detail: "C# / C++ automation product, Java 21 / Spring Boot 3, REST, PostgreSQL",
    href: "/cv/Sara_Ferraa_Software_Engineer.pdf",
  },
  {
    label: "ServiceNow / Consulting",
    detail: "ServiceNow CSA, customer-facing diagnosis, release and enterprise platforms",
    href: "/cv/Sara_Ferraa_ServiceNow_Consulting.pdf",
  },
];

export default function CvPage() {
  return (
    <main className="page-width" style={{ padding: "7rem 0 4rem", maxWidth: 640 }}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.4rem", margin: 0 }}>Sara Ferraa</h1>
      <p style={{ color: "var(--text-muted)", margin: "0.4rem 0 2rem" }}>
        Pick the CV that fits your role. Each opens as a one-page PDF.
      </p>
      <div style={{ display: "grid", gap: "1rem" }}>
        {CVS.map((cv) => (
          <a
            key={cv.href}
            href={cv.href}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "block",
              padding: "1.25rem 1.4rem",
              border: "1px solid var(--line)",
              borderRadius: 12,
              background: "var(--surface)",
              color: "var(--text)",
              textDecoration: "none",
            }}
          >
            <span style={{ display: "block", fontWeight: 600, fontSize: "1.15rem", color: "var(--accent)" }}>
              {cv.label} &rarr;
            </span>
            <span style={{ display: "block", color: "var(--text-muted)", marginTop: 4, fontSize: "0.95rem" }}>
              {cv.detail}
            </span>
          </a>
        ))}
      </div>
    </main>
  );
}
