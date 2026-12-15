import type { ReactNode } from "react";
import { site } from "@/site.config";
import { instagramHandle, links } from "@/lib/site";

/** Email, phone, WhatsApp and Instagram — only the ones filled in on site.config.ts. */
export function ContactLinks({ className, children }: { className?: string; children?: ReactNode }) {
  const rows: { label: string; value: string; href: string | null; external?: boolean }[] = [
    { label: "Email", value: site.email, href: links.email },
    { label: "Phone", value: site.phone, href: links.phone },
    { label: "WhatsApp", value: "Message on WhatsApp", href: links.whatsapp, external: true },
    { label: "Instagram", value: instagramHandle(), href: links.instagram, external: true },
  ];
  return (
    <dl className={className}>
      {rows.map((row) =>
        row.href ? (
          <div key={row.label}>
            <dt className="label">{row.label}</dt>
            <dd>
              <a href={row.href} {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {row.value}
              </a>
            </dd>
          </div>
        ) : null,
      )}
      {children}
    </dl>
  );
}
