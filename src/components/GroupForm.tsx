import { useState } from "react";
import { toast } from "@/hooks/use-toast";

export const GroupForm = () => {
  const [step, setStep] = useState(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "◆ Solicitação registrada", description: "Equipe entrará em contato." });
    setStep(1);
  };

  const labelClass = "text-[10px] uppercase tracking-[0.15em] text-muted-foreground mb-2 block";

  return (
    <div className="noir-card p-8 md:p-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-3 h-3 border border-foreground/30 rotate-45" />
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Frota</span>
      </div>
      <h3 className="text-3xl text-foreground mb-8" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
        Solicitar Frota
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Veículo</label>
                <select className="noir-input">
                  <option value="">Selecione</option>
                  <option value="sedan">Sedan Blindado</option>
                  <option value="suv">SUV Executivo</option>
                  <option value="van">Van Blindada</option>
                  <option value="onibus">Micro-ônibus</option>
                </select>
              </div>
              <div><label className={labelClass}>PAX</label><input type="number" min={1} placeholder="Nº" required className="noir-input" /></div>
            </div>
            <div><label className={labelClass}>Embarque</label><input placeholder="Endereço" required className="noir-input" /></div>
            <div><label className={labelClass}>Destino</label><input placeholder="Endereço" required className="noir-input" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Data/Hora Ida</label><input type="datetime-local" required className="noir-input" /></div>
              <div><label className={labelClass}>Data/Hora Retorno</label><input type="datetime-local" className="noir-input" /></div>
            </div>
            <div><label className={labelClass}>Briefing</label><textarea placeholder="Detalhes da operação" rows={3} className="noir-input resize-none" /></div>
            <div className="pt-2"><button type="button" onClick={() => setStep(2)} className="noir-btn w-full">Próximo →</button></div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Nome</label><input placeholder="Nome" required className="noir-input" /></div>
              <div><label className={labelClass}>E-mail</label><input type="email" placeholder="email" required className="noir-input" /></div>
              <div><label className={labelClass}>WhatsApp</label><input placeholder="(00) 00000-0000" required className="noir-input" /></div>
              <div><label className={labelClass}>Empresa</label><input placeholder="Razão social" className="noir-input" /></div>
            </div>
            <div className="pt-2 flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="noir-btn-outline flex-1">← Voltar</button>
              <button type="submit" className="noir-btn flex-1">Solicitar</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
