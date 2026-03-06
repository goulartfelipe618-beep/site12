import { useState } from "react";
import { toast } from "@/hooks/use-toast";

type TripType = "ida" | "ida-volta" | "hora";

export const TransferForm = () => {
  const [step, setStep] = useState(1);
  const [tripType, setTripType] = useState<TripType>("ida");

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
        <span className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Cotação</span>
      </div>
      <h3 className="text-3xl text-foreground mb-8" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
        Solicitar Transfer
      </h3>

      <div className="flex gap-0 mb-8 border border-border">
        {([["ida", "Ida"], ["ida-volta", "Ida/Volta"], ["hora", "Por Hora"]] as const).map(
          ([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setTripType(val)}
              className={`flex-1 py-3 text-[10px] tracking-[0.15em] uppercase transition-all ${
                tripType === val
                  ? "bg-foreground text-background font-medium"
                  : "bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          )
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {step === 1 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div><label className={labelClass}>PAX</label><input type="number" min={1} placeholder="Nº" required className="noir-input" /></div>
              <div><label className={labelClass}>Data</label><input type="date" required className="noir-input" /></div>
              <div><label className={labelClass}>Hora</label><input type="time" required className="noir-input" /></div>
            </div>
            {tripType === "hora" && (
              <div><label className={labelClass}>Horas</label><input type="number" min={1} placeholder="Qtd" required className="noir-input" /></div>
            )}
            <div><label className={labelClass}>Embarque</label><input placeholder="Endereço de origem" required className="noir-input" /></div>
            <div><label className={labelClass}>Destino</label><input placeholder="Endereço de destino" required className="noir-input" /></div>
            {tripType === "ida-volta" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label className={labelClass}>Data Retorno</label><input type="date" className="noir-input" /></div>
                <div><label className={labelClass}>Hora Retorno</label><input type="time" className="noir-input" /></div>
              </div>
            )}
            <div><label className={labelClass}>Obs</label><textarea placeholder="Instruções especiais" rows={2} className="noir-input resize-none" /></div>
            <div className="pt-2"><button type="button" onClick={() => setStep(2)} className="noir-btn w-full">Próximo →</button></div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><label className={labelClass}>Nome</label><input placeholder="Nome completo" required className="noir-input" /></div>
              <div><label className={labelClass}>E-mail</label><input type="email" placeholder="seu@email.com" required className="noir-input" /></div>
              <div><label className={labelClass}>WhatsApp</label><input placeholder="(00) 00000-0000" required className="noir-input" /></div>
              <div><label className={labelClass}>Empresa</label><input placeholder="Razão social" className="noir-input" /></div>
            </div>
            <div className="pt-2 flex gap-3">
              <button type="button" onClick={() => setStep(1)} className="noir-btn-outline flex-1">← Voltar</button>
              <button type="submit" className="noir-btn flex-1">Confirmar</button>
            </div>
          </>
        )}
      </form>
    </div>
  );
};
