"use client";
/**
 * Sticky header with:
 *  - Services mega menu (two grouped columns + featured CTA card).
 *    Open state is fully JS-controlled, so it ALWAYS closes after a link is clicked,
 *    on route change, on Escape and on outside click (no "stuck open" hover/focus states).
 *  - Light/dark toggle + theme colour panel
 *  - Mobile drawer with accordion services list
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown, Phone, ArrowRight, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "./Logo";
import { ModeToggle, ThemePanel } from "./ThemeControls";

const GROUPS = [
  { title: "SEO Services", items: SERVICES.filter((s) => s.group === "seo") },
  { title: "Web & Content", items: SERVICES.filter((s) => s.group === "web") },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [mega, setMega] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  const closeAll = useCallback(() => {
    setMega(false);
    setDrawer(false);
    // drop focus so nothing keeps the panel visually "active"
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on navigation
  useEffect(() => { setMega(false); setDrawer(false); }, [pathname]);

  // Escape + outside click
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    const onDown = (e: MouseEvent) => { if (mega && !megaRef.current?.contains(e.target as Node)) setMega(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); };
  }, [mega, closeAll]);

  useEffect(() => { document.body.style.overflow = drawer ? "hidden" : ""; }, [drawer]);

  // Desktop hover intent (small delay avoids flicker when moving the mouse into the panel)
  const isDesktop = () => window.matchMedia("(min-width: 901px)").matches;
  const enter = () => { if (!isDesktop()) return; window.clearTimeout(hoverTimer.current); setMega(true); };
  const leave = () => { if (!isDesktop()) return; hoverTimer.current = window.setTimeout(() => setMega(false), 160); };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const serviceActive = SERVICES.some((s) => pathname === `/${s.slug}`);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container header-inner">
        <Logo />

        <nav className={`nav ${drawer ? "is-open" : ""}`} aria-label="Main navigation">
          <Link href="/" className={`nav-link ${isActive("/") ? "active" : ""}`} onClick={closeAll}>Home</Link>
          <Link href="/about-us" className={`nav-link ${isActive("/about-us") ? "active" : ""}`} onClick={closeAll}>About</Link>

          <div className={`mega ${mega ? "is-open" : ""}`} ref={megaRef} onMouseEnter={enter} onMouseLeave={leave}>
            <button type="button" className={`nav-link mega-trigger ${serviceActive ? "active" : ""}`} aria-expanded={mega} aria-haspopup="true" onClick={() => setMega((v) => !v)}>
              Services <ChevronDown size={16} className="chev" />
            </button>
            <div className="mega-panel">
              <div className="mega-cols">
                {GROUPS.map((g) => (
                  <div key={g.title} className="mega-col">
                    <p className="mega-title">{g.title}</p>
                    {g.items.map((s, i) => (
                      <Link key={s.slug} href={`/${s.slug}`} className={`mega-item ${pathname === `/${s.slug}` ? "current" : ""}`} onClick={closeAll}>
                        <span className={`mega-icon tone-${(i % 6) + 1}`}><Icon name={s.icon} size={18} /></span>
                        <span className="mega-text">
                          <b>{s.name}</b>
                          <small>{s.blurb}</small>
                        </span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
              <aside className="mega-feature">
                <span className="mega-badge"><Sparkles size={14} /> Free offer</span>
                <h3>Get a free SEO audit</h3>
                <p>Find out exactly what&apos;s stopping your website from ranking – reviewed by an expert, not a tool.</p>
                <Link href="/contact-us" className="btn btn-light btn-sm" onClick={closeAll}>Claim free audit <ArrowRight size={16} /></Link>
                <a href={SITE.phoneHref} className="mega-phone"><Phone size={15} /> {SITE.phone}</a>
              </aside>
            </div>
          </div>

          <Link href="/contact-us" className={`nav-link ${isActive("/contact-us") ? "active" : ""}`} onClick={closeAll}>Contact</Link>

          <div className="nav-tools">
            <ModeToggle />
            <ThemePanel />
          </div>
          <Link href="/contact-us" className="btn btn-primary nav-cta" onClick={closeAll}>Free SEO Audit</Link>
        </nav>

        <button className="menu-toggle" aria-label={drawer ? "Close menu" : "Open menu"} aria-expanded={drawer} onClick={() => setDrawer((v) => !v)}>
          {drawer ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {drawer && <div className="nav-backdrop" onClick={() => setDrawer(false)} />}
    </header>
  );
}
