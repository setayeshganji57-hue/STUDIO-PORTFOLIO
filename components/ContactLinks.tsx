import { site } from "@/site.config";
import { instagramHandle, links } from "@/lib/site";

/** Email, phone, WhatsApp and Instagram. Placeholders show as plain text. */
export function ContactLinks({ className }: { className?: string }) {
  const rows: { label: string; value: string; href: string | null; external?: boolean }[] = [
    { label: "Email", value: site.email, href: links.email },
    { label: "Phone", value: site.phone, href: links.phone },
    { label: "WhatsApp", value: "Message on WhatsApp", href: links.whatsapp, external: true },
    { label: "Instagram", value: instagramHandle(), href: links.instagram, external: true },
  ];
  return (
    <dl className={className}>
      {rows.map((row) => (
        <div key={row.label}>
          <dt className="label">{row.label}</dt>
          <dd>
            {row.href ? (
              <a href={row.href} {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                {row.value}
              </a>
            ) : (
              <span>{row.label === "WhatsApp" ? site.whatsapp : row.value}</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
