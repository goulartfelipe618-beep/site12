import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Shield, Thermometer, Lock, Eye, Radio, Truck } from "lucide-react";

const Sobre = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-4">Sobre</span>
            <h1 className="text-5xl md:text-6xl text-foreground max-w-lg" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Forjados No Silêncio
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-6">
              <p className="text-muted-foreground leading-[1.8]">
                A Obsidian Transfer opera sob um princípio: segurança máxima não é negociável. Cada veículo passa por inspeção rigorosa. Cada motorista é treinado em protocolos de evasão e proteção.
              </p>
              <p className="text-muted-foreground leading-[1.8]">
                Nosso sistema de clima controlado garante temperatura ideal independente das condições externas. Isolamento acústico de cabine proporciona silêncio absoluto durante todo o trajeto.
              </p>
              <p className="text-muted-foreground leading-[1.8]">
                De operações corporativas a escoltas de alto risco — a Obsidian não falha.
              </p>
            </motion.div>

            <div className="noir-line my-12 max-w-xs" />

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="grid grid-cols-3 md:grid-cols-6 gap-6">
              {[
                { icon: Shield, label: "Blindagem" },
                { icon: Thermometer, label: "Clima" },
                { icon: Lock, label: "Segurança" },
                { icon: Eye, label: "Vigilância" },
                { icon: Radio, label: "Comms" },
                { icon: Truck, label: "Frota" },
              ].map((d) => (
                <div key={d.label}>
                  <d.icon size={20} className="text-foreground mb-2" strokeWidth={1} />
                  <p className="text-[9px] uppercase tracking-[0.15em] text-muted-foreground">{d.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Sobre;
