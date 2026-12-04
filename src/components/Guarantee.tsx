import React from 'react';
import { useVariante } from '../variante';
import { ShieldCheck, Lock } from 'lucide-react';

export const Guarantee: React.FC = () => {
  const { garantiaDias } = useVariante();
  const trinta = garantiaDias === 30;
  return (
    <section className="py-12 sm:py-16 px-4 max-w-4xl mx-auto">
      <div className={`rounded-3xl bg-white border border-[#E2DBC9] ${trinta ? 'p-5' : 'p-6'} sm:p-10 shadow-lg relative overflow-hidden`}>
        {/* Decorative corner glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF9F1C]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-8 text-center md:text-left">
          {/* Selo grande */}
          <div className="shrink-0 flex flex-col items-center justify-center w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-[#E07D00] via-[#FF9F1C] to-[#FFB74D] text-slate-950 p-2 shadow-xl border-4 border-white ring-4 ring-[#FF9F1C]/30">
            <ShieldCheck className="w-10 h-10 sm:w-14 sm:h-14 stroke-[2.2]" />
            <span className="text-[11px] sm:text-xs font-black uppercase tracking-tight text-center leading-tight mt-0.5">
              GARANTIA<br />{garantiaDias} DIAS
            </span>
          </div>

          {/* Texto principal */}
          <div className="flex-1 space-y-3">
            <h2 className={`${trinta ? 'text-[clamp(17px,5.4vw,24px)] whitespace-nowrap sm:whitespace-normal' : 'text-2xl'} sm:text-3xl lg:text-4xl font-black text-[#0E4B75] font-heading uppercase`}>
              TESTE NA AREIA POR {garantiaDias} DIAS
            </h2>
{trinta ? (
              <>
                <p className="text-[13px] sm:text-base text-slate-700 leading-relaxed font-medium">
                  Você tem 30 dias para testar os exercícios nas suas aulas e conhecer tudo o que o nosso aplicativo oferece.
                </p>
                <p className="text-[13px] sm:text-base text-slate-700 leading-relaxed font-medium">
                  Já são mais de 500 professores que confiaram no nosso trabalho, e queremos que você também possa experimentar com tranquilidade.
                </p>
                <p className="text-[13px] sm:text-base text-slate-700 leading-relaxed font-medium">
                  Se nesse período você perceber que não é o que esperava, basta chamar nossa equipe pelo WhatsApp e solicitar seu reembolso.
                </p>
                <p className="text-[13px] sm:text-base text-slate-900 leading-relaxed font-bold">
                  Você recebe 100% do seu dinheiro de volta. Sem perguntas e sem complicação.
                </p>
              </>
            ) : (
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium">
              Use os exercícios nas suas aulas durante 7 dias. Se achar que não serve para a sua turma, é só mandar uma mensagem no nosso WhatsApp dizendo "quero o reembolso". A gente devolve 100% do valor, sem pedir explicação e sem enrolação.
            </p>
            )}
          </div>
        </div>

        {/* Bloco ao lado/abaixo: Pagamento 100% seguro */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left bg-[#F7F4EE] p-4 rounded-2xl border border-[#E2DBC9]">
          <div className="w-10 h-10 rounded-full bg-[#0E4B75] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm sm:text-base font-bold text-[#0E4B75] flex items-center justify-center sm:justify-start gap-1.5">
              <span>🔒 Pagamento 100% seguro</span>
            </div>
            <div className="text-xs sm:text-sm text-slate-600 mt-0.5 font-medium">
              Seus dados ficam protegidos do início ao fim da compra.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
