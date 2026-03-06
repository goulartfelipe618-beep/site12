import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export const Header = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { to: "/", label: "Início" },
    { to: "/grupos", label: "Frota" },
    { to: "/sobre", label: "Sobre" },
    { to: "/contato", label: "Contato" },
  ];

  return (
    <>
      {/* Bottom bar — desktop */}
      <nav className="hidden md:flex fixed bottom-0 left-0 right-0 z-50 h-12 bg-card/95 backdrop-blur border-t border-border items-center justify-between px-8">
        <Link to="/" className="text-foreground font-normal text-lg tracking-[0.15em]" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
          OBSIDIAN
        </Link>
        <div className="flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-xs tracking-[0.15em] uppercase transition-colors duration-300 ${
                location.pathname === l.to
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
            >
              {l.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile header — top */}
      <header className="md:hidden fixed top-0 w-full z-50 bg-card/95 backdrop-blur border-b border-border">
        <div className="px-6 py-4 flex items-center justify-between">
          <Link to="/" className="text-foreground text-lg tracking-[0.15em]" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>OBSIDIAN</Link>
          <button className="text-foreground" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[57px] left-0 right-0 z-40 overflow-hidden bg-card/95 backdrop-blur border-b border-border"
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className={`text-xs tracking-[0.15em] uppercase py-2 ${
                    location.pathname === l.to ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Diamond anchor button — center-right */}
      <a
        href="#cotacao"
        className="fixed right-8 top-1/2 -translate-y-1/2 z-50 w-10 h-10 border border-foreground/30 flex items-center justify-center rotate-45 hover:border-foreground hover:bg-foreground/5 transition-all duration-300"
        aria-label="Cotação"
      >
        <span className="block w-1.5 h-1.5 bg-foreground rotate-[-45deg]" />
      </a>
    </>
  );
};
