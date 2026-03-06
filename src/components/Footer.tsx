import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="border-t border-border py-16 mb-12 md:mb-16">
    <div className="container mx-auto px-6">
      <div className="noir-line mb-10 max-w-xs" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="text-foreground text-2xl tracking-[0.15em] mb-1" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>OBSIDIAN</p>
          <p className="text-xs text-muted-foreground">Segurança Máxima. Clima Controlado.</p>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Nav</p>
          <div className="flex flex-col gap-2">
            {[
              { to: "/", label: "Início" },
              { to: "/grupos", label: "Frota" },
              { to: "/sobre", label: "Sobre" },
              { to: "/contato", label: "Contato" },
            ].map((l) => (
              <Link key={l.to} to={l.to} className="text-xs text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-4">Contato</p>
          <div className="flex flex-col gap-2 text-xs text-muted-foreground">
            <span>ops@obsidiantransfer.com.br</span>
            <span>+55 11 99999-9999</span>
          </div>
        </div>
      </div>

      <div className="noir-line mt-10 mb-6 max-w-xs" />
      <p className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase">
        © {new Date().getFullYear()} Obsidian Transfer
      </p>
    </div>
  </footer>
);
