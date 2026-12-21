import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowDownRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const navigation = [
  { href: "#projetos", label: "Projetos", number: "01" },
  { href: "#case", label: "Case", number: "02" },
  { href: "#stack", label: "Stack", number: "03" },
  { href: "#experiencia", label: "Experiência", number: "04" },
  { href: "#notas", label: "Notas", number: "05" },
  { href: "#contato", label: "Contato", number: "06" },
];

export function Header() {
  const { scrollYProgress } = useScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -58% 0px", threshold: [0, 0.1, 0.35] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => menuRef.current?.querySelector<HTMLElement>("button")?.focus(), 40);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !menuRef.current) return;
      const focusable = Array.from(menuRef.current.querySelectorAll<HTMLElement>("button, a[href]"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      previousFocus?.focus();
    };
  }, [menuOpen]);

  return (
    <>
      <motion.div className="page-progress" style={{ scaleX: scrollYProgress }} />
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand" href="#topo" aria-label="Rafael Scarpato, voltar ao início">
          <span className="brand-mark">RS</span>
          <span className="brand-name">RAFAEL SCARPATO<small>PRODUCT ENGINEER</small></span>
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className={active === item.href.slice(1) ? "active" : ""}>
              {item.label}
            </a>
          ))}
        </nav>
        <a className="header-cta" href="#contato">VAMOS CONVERSAR <ArrowDownRight size={18} /></a>
        <button ref={triggerRef} className="menu-toggle" type="button" onClick={() => setMenuOpen(true)} aria-label="Abrir menu" aria-expanded={menuOpen}>
          <Menu size={27} />
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navegação"
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            exit={{ clipPath: "inset(0 0 0 100%)" }}
            transition={{ duration: 0.28, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mobile-menu-top">
              <span className="mono">ÍNDICE / 2026</span>
              <button className="icon-button light" type="button" onClick={() => setMenuOpen(false)} aria-label="Fechar menu"><X size={28} /></button>
            </div>
            <nav aria-label="Navegação mobile">
              {navigation.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.06 + index * 0.035 }}
                >
                  <span className="mono">{item.number}</span>{item.label}<ArrowDownRight />
                </motion.a>
              ))}
            </nav>
            <div className="mobile-menu-footer mono">BRASIL · UTC−3<br />DESIGN + CÓDIGO + PRODUTO</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
