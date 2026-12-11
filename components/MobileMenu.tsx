"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type Item = { href: string; label: string; numeral?: string };

export function MobileMenu({ work, pages, footnote }: { work: Item[]; pages: Item[]; footnote: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  // Close after navigating.
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        className="menu-button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Menu
      </button>
      <dialog ref={dialog} className="menu-sheet" aria-label="Site menu">
        <div className="menu-sheet__top">
          <span className="label">Menu</span>
          <button type="button" className="menu-button" onClick={close} autoFocus>
            Close
          </button>
        </div>
        <nav aria-label="Mobile">
          <p className="label menu-sheet__group">Work</p>
          <ul className="menu-sheet__list">
            {work.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined}>
                  <span className="numeral">{item.numeral}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="menu-sheet__list menu-sheet__list--small">
            {pages.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="label menu-sheet__foot">{footnote}</p>
      </dialog>
    </>
  );
}
