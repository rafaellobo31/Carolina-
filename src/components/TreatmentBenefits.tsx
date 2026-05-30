/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, Clock, CalendarDays, ShieldCheck, HeartPulse, UserCheck, Flame } from "lucide-react";
import { Treatment } from "../types";

export default function TreatmentBenefits() {
  const [selectedTech, setSelectedTech] = useState<string>("toxina");

  const technologies = [
    {
      id: "toxina",
      name: "Toxina Botulínica de Alta Precisão",
      badge: "Estética Avançada",
      description: "Aplicações milimétricas projetadas para reerguer dobras sem restringir a pantomima facial natural.",
      characteristics: [
        { icon: Clock, title: "Sessão Rápida", text: "Tratamento em cerca de 15 a 25 minutos." },
        { icon: CalendarDays, title: "Início do efeito", text: "Resultados surgem entre 3 a 5 dias." },
        { icon: ShieldCheck, title: "Validade ideal", text: "Resultado pleno por 4 a 6 meses de duração." }
      ]
    },
    {
      id: "preventiva",
      name: "Tratamento Clínico Preventivo (Baby Botox)",
      badge: "Manutenção e Saúde",
      description: "Doses conservadoras indicadas para pacientes jovens que querem evitar as primeiras marcas fixas.",
      characteristics: [
        { icon: HeartPulse, title: "Estímulo Precoce", text: "Evita que linhas de expressão fiquem estáticas." },
        { icon: UserCheck, title: "Suavidade Extrema", text: "Altamente elogiado pela naturalidade de movimentos." },
        { icon: ShieldCheck, title: "Segura & Eficaz", text: "Protocolo testado sob rigoroso padrão médico." }
      ]
    }
  ];

  const currentTech = technologies.find((t) => t.id === selectedTech) || technologies[0];

  return (
    <div className="space-y-12">
      {/* Cards describing Core Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Benefit 1 */}
        <div className="group p-8 bg-white hover:bg-[#faf8f5] transition-all duration-300 border border-black/10 flex flex-col justify-between rounded-none">
          <div className="space-y-4">
            <div className="w-12 h-12 border border-black/10 flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform rounded-none bg-brand-surface">
              <Sparkles className="w-5 h-5 text-black" />
            </div>
            <h3 className="text-xl font-bold font-serif text-charcoal-text leading-snug">Prevenção de Rugas</h3>
            <p className="text-xs text-charcoal-text/70 leading-relaxed font-light">
              Atua preventivamente focado em marcas dinâmicas, impedindo que contrações musculares repetidas se transformem em sulcos permanentes e vincados.
            </p>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-black/50 mt-6 block">Estética Preventiva</span>
        </div>

        {/* Benefit 2 */}
        <div className="group p-8 bg-white hover:bg-[#faf8f5] transition-all duration-300 border border-black/10 flex flex-col justify-between rounded-none">
          <div className="space-y-4">
            <div className="w-12 h-12 border border-black/10 flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform rounded-none bg-brand-surface">
              <UserCheck className="w-5 h-5 text-black" />
            </div>
            <h3 className="text-xl font-bold font-serif text-charcoal-text leading-snug">Filosofia Natural Look</h3>
            <p className="text-xs text-charcoal-text/70 leading-relaxed font-light">
              Técnicas de dosagem calculada que respeitam a mobilidade e expressão facial natural, descartando fisionomias congeladas ou artificiais.
            </p>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-black/50 mt-6 block">Identidade Preservada</span>
        </div>

        {/* Benefit 3 */}
        <div className="group p-8 bg-white hover:bg-[#faf8f5] transition-all duration-300 border border-black/10 flex flex-col justify-between rounded-none">
          <div className="space-y-4">
            <div className="w-12 h-12 border border-black/10 flex items-center justify-center mx-auto mb-2 group-hover:scale-105 transition-transform rounded-none bg-brand-surface">
              <Flame className="w-5 h-5 text-black" />
            </div>
            <h3 className="text-xl font-bold font-serif text-charcoal-text leading-snug">Recuperação Rápida</h3>
            <p className="text-xs text-charcoal-text/70 leading-relaxed font-light">
              Protocolo clínico de alta precisão que permite o retorno imediato à rotina habitual de trabalho ou convívio logo após a sessão.
            </p>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-black/50 mt-6 block">Zero Down-Time</span>
        </div>
      </div>

      {/* Advanced Scientific Tabs */}
      <div className="bg-[#efede8]/60 p-6 lg:p-12 border border-black/10 rounded-none">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-black/10 pb-6 mb-8">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-black/50 block mb-1">
              Rigor Científico & Anatomia
            </span>
            <h3 className="text-2xl font-serif text-charcoal-text font-bold">
              Procedimento Médico Estético Integrado
            </h3>
          </div>

          {/* Option Selector Toggle */}
          <div className="flex gap-2 w-full lg:w-auto">
            {technologies.map((tech) => (
              <button
                key={tech.id}
                onClick={() => setSelectedTech(tech.id)}
                className={`flex-1 lg:flex-none px-4 py-2 border text-[10px] tracking-widest font-bold uppercase transition-all duration-300 rounded-none ${
                  selectedTech === tech.id
                    ? "bg-[#1a1a1a] text-white border-[#1a1a1a]"
                    : "bg-white text-charcoal-text/75 border-black/10 hover:border-black/35"
                }`}
              >
                {tech.id === "toxina" ? "Toxina Botulínica" : "Baby Botox"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <span className="px-3 py-1 bg-black text-white text-[9px] uppercase tracking-[0.2em] font-bold inline-block rounded-none font-mono">
              {currentTech.badge}
            </span>
            <h4 className="text-2xl font-bold font-serif text-charcoal-text leading-tight italic">
              {currentTech.name}
            </h4>
            <p className="text-sm text-charcoal-text/80 leading-relaxed font-light">
              {currentTech.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              {currentTech.characteristics.map((c, index) => {
                const IconComp = c.icon;
                return (
                  <div key={index} className="bg-white p-5 border border-black/10 rounded-none">
                    <IconComp className="w-5 h-5 text-black mb-3" />
                    <span className="block text-xs font-bold text-charcoal-text font-serif">{c.title}</span>
                    <span className="block text-[10px] text-charcoal-text/60 mt-1 font-light leading-snug">{c.text}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white p-6 border border-black/10 rounded-none relative overflow-hidden">
              <h5 className="font-serif text-charcoal-text font-bold mb-3 text-base">Controle e Aplicação Segura</h5>
              <p className="text-xs text-charcoal-text/80 leading-relaxed font-light">
                Utilizando agulhas importadas de calibre microscópico, as dosagens dinâmicas são introduzidas cirurgicamente nos pontos de tensão estressados. O rejuvenescimento gradualmente confere luminosidade e frescor, realçando os pontos de luz originais do paciente.
              </p>
            </div>

            <div className="bg-white p-6 border border-black/10 rounded-none">
              <h5 className="font-serif text-charcoal-text font-bold mb-3 text-base">Diretrizes Clínicas de Excelência</h5>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-charcoal-text/80">
                <div className="flex gap-2">
                  <span className="text-black font-bold">•</span>
                  <span className="font-light">Avaliação fisionômica global</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-black font-bold">•</span>
                  <span className="font-light">Seringas de micro-dosagem</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-black font-bold">•</span>
                  <span className="font-light">Harmonização preventiva</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-black font-bold">•</span>
                  <span className="font-light">Retorno clínico em 14 dias</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
