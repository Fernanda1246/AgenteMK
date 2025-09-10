"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./MobileMenu.module.css";

export default function MobileMenu({
  open, onClose, showOnboardingCta = false
}: { open: boolean; onClose: () => void; showOnboardingCta?: boolean }) {

  const [pendingCount, setPendingCount] = useState<number>(0);

  useEffect(() => {
    async function load(){
      try{
        const res = await fetch("/api/approvals", { cache: "no-store" });
        const data = await res.json();
        setPendingCount((data?.pending?.length) ?? 0);
      }catch{}
    }
    if (open) load();
  }, [open]);

  // ESC + travar scroll
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    if (open) { document.body.style.overflow = "hidden"; }
    else { document.body.style.overflow = ""; }
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, onClose]);

  return (
    <>
      <div
        className={`${styles.overlay} ${open ? styles.show : ""}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        id="mobile-menu"
        className={`${styles.drawer} ${open ? styles.open : ""}`}
        role="dialog"
        aria-modal="true"
      >
        <div className={styles.header}>
          <strong>Menu</strong>
          <button className={styles.close} onClick={onClose} aria-label="Fechar menu">✕</button>
        </div>

        <nav className={styles.navlist} onClick={onClose}>
          {showOnboardingCta && (
            <Link className={styles.cta} href="/company">Começar onboarding</Link>
          )}
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/campaigns">Campanhas</Link>
          <Link href="/approvals">
            Aprovações {pendingCount>0 && <span className={styles.badge}>{pendingCount}</span>}
          </Link>
          <Link href="/reports">Relatórios</Link>
          <Link href="/settings">Configurações</Link>
        </nav>
      </aside>
    </>
  );
}
