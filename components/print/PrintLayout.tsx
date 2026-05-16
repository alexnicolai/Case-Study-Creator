"use client";

import {
  GENERATED_KEYS,
  GENERATED_LABELS,
  IMAGE_BEARING_KEYS,
} from "@/lib/schema";
import { useWorkspace } from "@/lib/state";
import { synthesizeCaption } from "@/lib/synthesize";

function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

/**
 * Hidden on screen; revealed only in print media (see globals.css). This is
 * what the browser renders when the user exports a PDF.
 */
export function PrintLayout() {
  const { state } = useWorkspace();
  const { meta, generated, images } = state.project;

  const metaParts = [
    meta.role,
    meta.company,
    meta.projectType,
    meta.dateRange,
    meta.team,
    meta.platforms,
    meta.tools,
  ]
    .map((v) => v?.trim())
    .filter((v): v is string => Boolean(v));

  return (
    <div className="print-only" aria-hidden="true">
      <article className="text-black" style={{ fontSize: "11pt" }}>
        <header className="print-section" style={{ marginBottom: "20px" }}>
          <h1 style={{ fontSize: "24pt", fontWeight: 700, lineHeight: 1.2 }}>
            {meta.title.trim() || "Untitled case study"}
          </h1>
          {meta.subtitle?.trim() ? (
            <p style={{ fontSize: "13pt", color: "#444", marginTop: "4px" }}>
              {meta.subtitle.trim()}
            </p>
          ) : null}
          {metaParts.length > 0 ? (
            <p
              style={{
                fontSize: "9.5pt",
                color: "#555",
                marginTop: "10px",
                borderTop: "1px solid #ddd",
                paddingTop: "8px",
              }}
            >
              {metaParts.join("  ·  ")}
            </p>
          ) : null}
        </header>

        {generated.summary?.trim() ? (
          <p
            className="print-section"
            style={{
              fontSize: "11pt",
              fontStyle: "italic",
              color: "#333",
              borderLeft: "3px solid #ccc",
              paddingLeft: "12px",
              marginBottom: "18px",
            }}
          >
            {generated.summary.trim()}
          </p>
        ) : null}

        {GENERATED_KEYS.map((key) => {
          const body = generated[key]?.trim() ?? "";
          const sectionImages = IMAGE_BEARING_KEYS.includes(key)
            ? [...images]
                .filter((img) => img.section === key)
                .sort((a, b) => a.order - b.order)
            : [];
          if (!body && sectionImages.length === 0) return null;

          return (
            <section
              key={key}
              className="print-section"
              style={{ marginBottom: "18px" }}
            >
              <h2
                style={{
                  fontSize: "14pt",
                  fontWeight: 700,
                  marginBottom: "6px",
                  breakAfter: "avoid",
                }}
              >
                {GENERATED_LABELS[key]}
              </h2>
              {paragraphs(body).map((para, i) => (
                <p
                  key={i}
                  style={{
                    lineHeight: 1.5,
                    marginBottom: "8px",
                  }}
                >
                  {para}
                </p>
              ))}
              {sectionImages.map((image) => {
                const caption =
                  image.generatedCaption.trim() || synthesizeCaption(image);
                return (
                  <figure
                    key={image.id}
                    className="print-image"
                    style={{ margin: "12px 0" }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image.objectUrl}
                      alt={image.alt || image.title}
                      style={{
                        maxWidth: "100%",
                        maxHeight: "320px",
                        border: "1px solid #ddd",
                      }}
                    />
                    {caption ? (
                      <figcaption
                        style={{
                          fontSize: "9pt",
                          color: "#555",
                          fontStyle: "italic",
                          marginTop: "4px",
                        }}
                      >
                        {caption}
                      </figcaption>
                    ) : null}
                  </figure>
                );
              })}
            </section>
          );
        })}
      </article>
    </div>
  );
}
