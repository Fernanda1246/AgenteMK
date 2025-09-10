"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navbar.module.css";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [pendingCount, setPendingCount] = useState<number>(0);
  const [needsOnboarding, setNeedsOnboarding] = useState<boolean>(false);

  const isActive = (href: string) => pathname === href ? styles.active : "";

  useEffect(() => {
    async function load(){
      try{
        const res = await fetch("/api/approvals", { cache: "no-store" });
        const data = await res.json();
        setPendingCount((data?.pending?.length) ?? 0);
      }catch{}
    }
    load();
  }, []);

  useEffect(() => {
    async function checkOnboarding(){
      try{
        const res = await fetch("/api/onboarding/status", { cache: "no-store" });
        const data = await res.json();
        setNeedsOnboarding(!data.complete);
      }catch{}
    }
    checkOnboarding();
  }, []);

  return (
    <>
      <header className={styles.nav}>
        <div className={styles.left}>
          <button
            className={styles.burger}
            aria-label="Abrir menu"
            aria-controls="mobile-menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <span className={styles.burgerBar} />
            <span className={styles.burgerBar} />
            <span className={styles.burgerBar} />
          </button>

          <Link href="/dashboard" className={styles.brand}>Agente IA</Link>

          <nav className={styles.links}>
            <Link className={isActive("/dashboard")} href="/dashboard">Dashboard</Link>
            <Link className={isActive("/campaigns")} href="/campaigns">Campanhas</Link>
            <Link className={isActive("/approvals")} href="/approvals">
              Aprovações {pendingCount>0 && <span className={styles.badge}>{pendingCount}</span>}
            </Link>
            <Link className={isActive("/reports")} href="/reports">Relatórios</Link>
            <Link className={isActive("/settings")} href="/settings">Configurações</Link>
          </nav>
        </div>

        <div className={styles.right}>
          {needsOnboarding && (
            <Link href="/company" className={styles.cta}>
              Começar onboarding
            </Link>
          )}
          <ThemeToggle />
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} showOnboardingCta={needsOnboarding} />
    </>
  );
}
