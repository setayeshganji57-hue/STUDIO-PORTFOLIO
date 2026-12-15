import Link from "next/link";
import { booking } from "@/site.config";
import { isFilled } from "@/lib/site";

/**
 * The "Book a free call" button. Goes to the online booking page once
 * booking.url is filled in on site.config.ts, and to the Contact page until then.
 */
export function BookCall({ className = "cta", label = booking.label }: { className?: string; label?: string }) {
  if (isFilled(booking.url)) {
    return (
      <a href={booking.url} className={className} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  return (
    <Link href="/contact" className={className}>
      {label}
    </Link>
  );
}
