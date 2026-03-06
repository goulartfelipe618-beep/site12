import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TransferForm } from "@/components/TransferForm";
import { motion } from "framer-motion";
import { Shield, Thermometer, Lock, Eye } from "lucide-react";
import noirSedan from "@/assets/noir-sedan.jpg";
import noirInterior from "@/assets/noir-interior.jpg";
import noirFleet from "@/assets/noir-fleet.jpg";

const services = [
  { img: noirSedan, title: "Sedan Blindado", desc: "Blindagem balística, clima controlado zona dual e rastreamento em tempo real." },
  { img: noirInterior, title: "Cabine Climatizada", desc: "Temperatura personalizada, isolamento total e silêncio absoluto." },
  { img: noirFleet, title: "Frota Operacional", desc: "Comboios coordenados para logística de alto risco e grandes eventos." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative min-h-screen flex items-end overflow-hidden pb-24 pt-20 md:pt-0">
        <div className="absolute inset-0">
          <img src={noirSedan} alt="Sedan blindado em paisagem vulcânica" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative container mx-auto px-6"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 border border-foreground/30 rotate-45" />
              <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground">Segurança Máxima</span>
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6 text-foreground" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Controle<br />
              Absoluto<br />
              Em Cada Trajeto
            </h1>
            <p className="text-sm text-muted-foreground leading-relaxed mb-10 max-w-md">
              Blindagem de alto nível, clima controlado e a segurança que operações críticas exigem.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#cotacao" className="noir-btn inline-block">Solicitar Cotação</a>
              <a href="#servicos" className="noir-btn-outline inline-block">Ver Serviços</a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* KPIs */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl">
            {[
              { value: "24/7", label: "Operação" },
              { value: "–30°", label: "Clima Mínimo" },
              { value: "NIV IV", label: "Blindagem" },
              { value: "99.9%", label: "Uptime" },
            ].map((kpi, i) => (
              <motion.div key={kpi.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <p className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>{kpi.value}</p>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">{kpi.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tall vertical service cards */}
      <section id="servicos" className="py-24 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="mb-12">
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-2">Serviços</span>
            <h2 className="text-4xl md:text-5xl text-foreground" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Operações Blindadas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="noir-card overflow-hidden"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-foreground mb-2" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>{s.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-20 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl">
            {[
              { icon: Shield, title: "Blindagem", desc: "Até Nível IV certificado" },
              { icon: Thermometer, title: "Clima", desc: "Zona dual controlada" },
              { icon: Lock, title: "Segurança", desc: "Escoltas e batedores" },
              { icon: Eye, title: "Monitoramento", desc: "Rastreamento em tempo real" },
            ].map((f, i) => (
              <motion.div key={f.title} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <f.icon size={24} className="text-foreground mb-3" strokeWidth={1} />
                <p className="text-sm text-foreground uppercase tracking-wider mb-1">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="cotacao" className="py-24 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <TransferForm />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
