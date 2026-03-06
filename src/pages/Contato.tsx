import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle } from "lucide-react";

const Contato = () => {
  const info = [
    { icon: Mail, label: "E-mail", value: "ops@obsidiantransfer.com.br", href: "mailto:ops@obsidiantransfer.com.br" },
    { icon: Phone, label: "Telefone", value: "+55 11 99999-9999", href: "tel:+5511999999999" },
    { icon: MessageCircle, label: "WhatsApp", value: "+55 11 99999-9999", href: "https://wa.me/5511999999999" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="container mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-4">Canal Direto</span>
            <h1 className="text-5xl md:text-6xl text-foreground" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              Contato
            </h1>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 max-w-lg">
          <div className="noir-card p-8 md:p-12">
            <div className="space-y-4">
              {info.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 border border-border hover:border-foreground/30 transition-colors group"
                >
                  <item.icon size={20} className="text-foreground flex-shrink-0" strokeWidth={1} />
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
                    <p className="text-foreground text-sm">{item.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="noir-line my-8" />

            <a
              href="https://wa.me/5511999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="noir-btn block text-center w-full"
            >
              WhatsApp Direto
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contato;
