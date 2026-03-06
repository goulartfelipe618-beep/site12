import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GroupForm } from "@/components/GroupForm";
import { motion } from "framer-motion";
import noirFleet from "@/assets/noir-fleet.jpg";
import noirSedan from "@/assets/noir-sedan.jpg";
import noirInterior from "@/assets/noir-interior.jpg";

const fleet = [
  { img: noirSedan, title: "Sedan Blindado", pax: "1-3", armor: "Nível III-A / IV" },
  { img: noirInterior, title: "SUV Executivo", pax: "1-5", armor: "Nível III-A / IV" },
  { img: noirFleet, title: "Van Blindada", pax: "6-14", armor: "Nível III-A" },
];

const Grupos = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-4">Frota Operacional</span>
            <h1 className="text-5xl md:text-6xl text-foreground max-w-lg" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Veículos Para Cada Cenário
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Tall vertical cards */}
      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl">
            {fleet.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="noir-card overflow-hidden"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img src={v.img} alt={v.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl text-foreground mb-2" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>{v.title}</h3>
                  <div className="flex gap-4">
                    <span className="text-xs text-muted-foreground">{v.pax} PAX</span>
                    <span className="text-xs text-foreground/70">{v.armor}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section id="cotacao" className="py-24 border-t border-border">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl">
            <GroupForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Grupos;
