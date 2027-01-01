import React from "react";

interface FreeBrowserCallButtonProps {
  /** Verified line slug created at https://internationalcall.co/app/call-buttons */
  slug: string;
  businessName: string;
  mode?: "button" | "embed";
  label?: string;
}

export function FreeBrowserCallButton({
  slug,
  businessName,
  mode = "button",
  label = "Call us free from abroad",
}: FreeBrowserCallButtonProps) {
  const safeSlug = encodeURIComponent(slug);
  const url = `https://internationalcall.co/reach/${safeSlug}`;

  if (mode === "embed") {
    return (
      <iframe
        src={`${url}?embed=1`}
        title={`Call ${businessName} free from your browser`}
        allow="microphone"
        loading="lazy"
        style={{
          width: "100%",
          maxWidth: 420,
          height: 380,
          border: "1px solid #e2e8f0",
          borderRadius: 20,
          background: "#ffffff",
        }}
      />
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Call ${businessName} free from your browser`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "12px 20px",
        borderRadius: 9999,
        background: "#2563EB",
        color: "#ffffff",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: 15,
        fontWeight: 600,
        textDecoration: "none",
      }}
    >
      {label}
    </a>
  );
}
