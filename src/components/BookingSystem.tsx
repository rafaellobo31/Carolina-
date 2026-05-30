/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { Calendar, Clock, Sparkles, User, Phone, Mail, FileText, CheckCircle2, ChevronRight, Copy } from "lucide-react";
import { BookingState } from "../types";

interface BookingSystemProps {
  preSelectedTreatment?: string;
}

export default function BookingSystem({ preSelectedTreatment }: BookingSystemProps) {
  const [formData, setFormData] = useState<BookingState>({
    treatmentId: "preventivo",
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    date: "",
    timeSlot: "",
    hadBotoxBefore: false,
    notes: ""
  });

  const [activeTab, setActiveTab] = useState<"details" | "schedule">("details");
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Sync recommendation if selected from the Quiz
  useEffect(() => {
    if (preSelectedTreatment) {
      const formattedName = preSelectedTreatment;
      setFormData((prev) => ({
        ...prev,
        notes: `Recomendação de autoavaliação: ${formattedName}. \n` + prev.notes
      }));
    }
  }, [preSelectedTreatment]);

  // Pre-configured clinic treatments and slots
  const treatments = [
    { id: "preventivo", name: "Baby Botox (Preventivo Facial)", duration: "25 min" },
    { id: "natural", name: "Dra. Carolina Natural Look (Geral/Terço Superior)", duration: "40 min" },
    { id: "expressor", name: "Protocolo Reestruturante Facial Integral", duration: "1h 15min" },
    { id: "terapeutico", name: "Terapêutico (Bruxismo / Sorriso Gengival / Hiperidrose)", duration: "30 min" }
  ];

  // Simulated Available Dates: next 5 clinical business days starting from today (2026-05-29 is Friday)
  const availableDates = [
    { label: "Seg, 01 Jun", value: "2026-06-01", isToday: false },
    { label: "Ter, 02 Jun", value: "2026-06-02", isToday: false },
    { label: "Qua, 03 Jun", value: "2026-06-03", isToday: false },
    { label: "Qui, 04 Jun", value: "2026-06-04", isToday: false },
    { label: "Sex, 05 Jun", value: "2026-06-05", isToday: false }
  ];

  const timeSlots = ["09:00", "10:30", "13:30", "15:00", "16:30", "18:00"];

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (value: boolean) => {
    setFormData((prev) => ({ ...prev, hadBotoxBefore: value }));
  };

  const selectDate = (dateVal: string) => {
    setFormData((prev) => ({ ...prev, date: dateVal }));
  };

  const selectTime = (timeVal: string) => {
    setFormData((prev) => ({ ...prev, timeSlot: timeVal }));
  };

  const selectedTreatmentName = treatments.find((t) => t.id === formData.treatmentId)?.name || "Tratamento Personalizado";
  const selectedDateLabel = availableDates.find((d) => d.value === formData.date)?.label || "Data não selecionada";

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.patientName || !formData.patientPhone || !formData.date || !formData.timeSlot) {
      setActiveTab("schedule");
      // Highlights need to fill out scheduling fields
      return;
    }
    setIsSubmitted(true);
  };

  const getWhatsAppLink = () => {
    const clinicPhone = "5571999999999"; // Salvador Contact Number in standard URL format
    const beforeText = formData.hadBotoxBefore ? "Sim, já realizei antes" : "Não, primeira vez";
    const rawMessage = `Olá Dra. Carolina! Gostaria de solicitar um agendamento estético de Toxina Botulínica:
    
- *Paciente:* ${formData.patientName}
- *Tratamento:* ${selectedTreatmentName}
- *Data desejada:* ${selectedDateLabel} às ${formData.timeSlot}
- *Já realizou aplicação?:* ${beforeText}
- *Observações:* ${formData.notes || "Nenhuma"}
- *Contato:* Telefone ${formData.patientPhone} / E-mail ${formData.patientEmail || "Não informado"}

Aguardo confirmação da equipe de recepção. Obrigado!`;

    return `https://api.whatsapp.com/send?phone=${clinicPhone}&text=${encodeURIComponent(rawMessage)}`;
  };

  const handleCopyTicket = () => {
    const beforeText = formData.hadBotoxBefore ? "Sim" : "Não";
    const textToCopy = `Dra. Carolina Oliveira Lima Ferreira - Solicitação de Agendamento Estético
Paciente: ${formData.patientName}
Procedimento: ${selectedTreatmentName}
Duração/Horário: ${selectedDateLabel} às ${formData.timeSlot}
Já fez aplicação?: ${beforeText}
Contato: ${formData.patientPhone}
Notas: ${formData.notes || "Nenhuma"}`;

    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="booking-system-anchor" className="bg-[#f5f2ed] p-6 lg:p-12 border border-black/10 max-w-3xl mx-auto">
      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-black/10 pb-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/50 block mb-1">
                Soluções Personalizadas
              </span>
              <h3 className="text-xl lg:text-3xl font-serif text-charcoal-text font-bold">
                Agendamento de Precisão
              </h3>
            </div>

            {/* Step Tabs Navigation */}
            <div className="flex gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => setActiveTab("details")}
                className={`flex-1 sm:flex-initial px-4 py-2 border text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === "details"
                    ? "bg-[#1a1a1a] text-white border-[#1a1a1a]"
                    : "bg-white text-charcoal-text/75 border-[#1a1a1a]/10 hover:border-[#1a1a1a]/35"
                }`}
              >
                1. Seus Dados
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("schedule")}
                className={`flex-1 sm:flex-initial px-4 py-2 border text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === "schedule"
                    ? "bg-[#1a1a1a] text-white border-[#1a1a1a]"
                    : "bg-white text-charcoal-text/75 border-[#1a1a1a]/10 hover:border-[#1a1a1a]/35"
                }`}
              >
                2. Data & Horário
              </button>
            </div>
          </div>

          {/* Form Content Steps */}
          {activeTab === "details" ? (
            <div className="space-y-5">
              {/* Patient Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/60 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-black" />
                  Nome Completo
                </label>
                <input
                  type="text"
                  name="patientName"
                  required
                  value={formData.patientName}
                  onChange={handleInputChange}
                  placeholder="Ex: Rafaela Lobo Ferreira"
                  className="w-full bg-white border border-black/10 py-3 px-4 text-xs font-light text-charcoal-text focus:outline-none focus:border-black transition-colors rounded-none placeholder:text-gray-400 font-sans"
                />
              </div>

              {/* Dynamic Grid for Contact Settings */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/60 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-black" />
                    Telefone para WhatsApp
                  </label>
                  <input
                    type="tel"
                    name="patientPhone"
                    required
                    value={formData.patientPhone}
                    onChange={handleInputChange}
                    placeholder="Ex: (54) 99999-9999"
                    className="w-full bg-white border border-black/10 py-3 px-4 text-xs font-light text-charcoal-text focus:outline-none focus:border-black transition-colors rounded-none placeholder:text-gray-400 font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/60 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-black" />
                    E-mail do Paciente
                  </label>
                  <input
                    type="email"
                    name="patientEmail"
                    value={formData.patientEmail || ""}
                    onChange={handleInputChange}
                    placeholder="Ex: rafaela@email.com"
                    className="w-full bg-white border border-black/10 py-3 px-4 text-xs font-light text-charcoal-text focus:outline-none focus:border-black transition-colors rounded-none placeholder:text-gray-400 font-sans"
                  />
                </div>
              </div>

              {/* Medical History Switcher */}
              <div className="bg-white p-5 border border-black/10 space-y-3">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/50 block">
                  Histórico e Avaliação Clínica
                </span>
                <p className="text-xs text-charcoal-text font-light">
                  Já realizou aplicação de Toxina Botulínica (Botox) anteriormente?
                </p>
                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCheckboxChange(true)}
                    className={`flex-1 sm:flex-none px-4 py-2 text-[10px] uppercase font-bold tracking-wider border transition-all duration-300 rounded-none ${
                      formData.hadBotoxBefore
                        ? "bg-[#1a1a1a] border-[#1a1a1a] text-white"
                        : "bg-white border-black/10 text-charcoal-text/70 hover:border-black/35"
                    }`}
                  >
                    Sim, já realizei
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCheckboxChange(false)}
                    className={`flex-1 sm:flex-none px-4 py-2 text-[10px] uppercase font-bold tracking-wider border transition-all duration-300 rounded-none ${
                      !formData.hadBotoxBefore
                        ? "bg-[#1a1a1a] border-[#1a1a1a] text-white"
                        : "bg-white border-black/10 text-charcoal-text/70 hover:border-black/35"
                    }`}
                  >
                    Não, primeira vez
                  </button>
                </div>
              </div>

              {/* Special Notes & Custom Recommendations */}
              <div className="space-y-1.5">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/60 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-black" />
                  Observações ou Objetivos Estéticos desejados
                </label>
                <textarea
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Escreva aqui detalhes sobre suas expectativas estéticas..."
                  className="w-full bg-white border border-black/10 py-3 px-4 text-xs font-light text-charcoal-text focus:outline-none focus:border-black transition-colors rounded-none placeholder:text-gray-400 font-sans"
                />
              </div>

              {/* Next Step CTA */}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => setActiveTab("schedule")}
                  className="w-full py-4 bg-black hover:bg-black/90 text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 rounded-none"
                >
                  Continuar para Data e Horário
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Treatment Type selector list */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/60 block">
                  Procedimento Principal Aplicado
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {treatments.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, treatmentId: t.id })}
                      className={`text-left p-4 border text-xs transition-all duration-300 rounded-none ${
                        formData.treatmentId === t.id
                          ? "bg-[#1a1a1a] border-[#1a1a1a] text-white"
                          : "bg-white border-black/10 text-charcoal-text/70 hover:bg-[#efede8] hover:border-black/35"
                      }`}
                    >
                      <div className="font-bold tracking-wide text-xs">{t.name}</div>
                      <div className={`text-[10px] ${formData.treatmentId === t.id ? "text-white/80" : "text-charcoal-text/50"} mt-0.5 font-mono`}>
                        Tempo: {t.duration}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Available dates grid */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/60 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-black" />
                  Datas Disponíveis na Próxima Semana (Salvador)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {availableDates.map((d, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => selectDate(d.value)}
                      className={`py-3.5 border text-center transition-all duration-300 rounded-none ${
                        formData.date === d.value
                          ? "bg-[#1a1a1a] border-[#1a1a1a] text-white"
                          : "bg-white border-black/10 text-charcoal-text/70 hover:bg-[#efede8] hover:border-black/35"
                      }`}
                    >
                      <span className="block text-xs font-bold font-serif">{d.label}</span>
                      <span className="block text-[8px] opacity-70 uppercase tracking-widest mt-1 font-mono">Disponível</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots layout */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/60 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-black" />
                  Selecione o Horário Disponível
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {timeSlots.map((ts, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => selectTime(ts)}
                      className={`py-2.5 border text-center text-xs transition-all duration-300 rounded-none font-mono ${
                        formData.timeSlot === ts
                          ? "bg-[#1a1a1a] border-[#1a1a1a] text-white font-bold"
                          : "bg-white border-black/10 text-charcoal-text/70 hover:bg-[#efede8] hover:border-black/35"
                      }`}
                    >
                      {ts}
                    </button>
                  ))}
                </div>
              </div>

              {/* Navigation Back & Submit CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-black/10">
                <button
                  type="button"
                  onClick={() => setActiveTab("details")}
                  className="sm:w-1/3 py-3.5 border border-black/15 bg-white text-charcoal-text hover:bg-brand-surface text-[10px] font-bold uppercase tracking-widest transition-all rounded-none"
                >
                  Voltar aos Dados
                </button>
                <button
                  type="submit"
                  disabled={!formData.patientName || !formData.patientPhone || !formData.date || !formData.timeSlot}
                  className="sm:w-2/3 py-4 bg-black text-white hover:bg-black/90 text-[10px] font-bold uppercase tracking-[0.2em] transition-all disabled:opacity-50 disabled:cursor-not-allowed rounded-none flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Confirmar Pré-Agendamento Clínico
                </button>
              </div>
            </div>
          )}
        </form>
      ) : (
        <div className="space-y-8 py-4 text-center">
          {/* Confirmed / success ticket screen */}
          <div className="max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 border border-black/10 flex items-center justify-center mx-auto">
              <div className="w-3.5 h-3.5 bg-black rounded-full animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-black/50 block">
                Solicitação Efetuada com Sucesso
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif text-charcoal-text font-bold mt-1.5 italic">
                Quase pronto, {formData.patientName.split(" ")[0]}!
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-text/70 mt-3 leading-relaxed font-light">
                Nossos analistas estéticos da recepção já receberam sua solicitação de consulta. Para confirmar seu horário de forma prioritária na agenda da Dra. Carolina, clique abaixo para enviar o ticket formatado pelo WhatsApp.
              </p>
            </div>
          </div>

          {/* Ticket Receipt Visualizer Box */}
          <div className="p-8 bg-white border border-black/10 max-w-lg mx-auto text-left relative overflow-hidden rounded-none">
            <div className="border-b border-dashed border-black/20 pb-4 mb-4 flex justify-between items-center">
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-charcoal-text">
                Ticket Estética de Precisão
              </span>
              <span className="text-[8px] uppercase tracking-wider text-black bg-[#f5f2ed] px-2 py-0.5 font-mono">
                Pendente
              </span>
            </div>

            <div className="space-y-3.5 text-xs text-charcoal-text">
              <div>
                <span className="text-charcoal-text/40 block uppercase tracking-widest text-[8px] font-bold">Paciente</span>
                <strong className="text-sm text-charcoal-text">{formData.patientName}</strong>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <span className="text-charcoal-text/40 block uppercase tracking-widest text-[8px] font-bold">Procedimento</span>
                  <span className="font-light text-charcoal-text">{selectedTreatmentName}</span>
                </div>
                <div>
                  <span className="text-charcoal-text/40 block uppercase tracking-widest text-[8px] font-bold">Horário de Preferência</span>
                  <span className="font-bold text-black font-serif italic">{selectedDateLabel} às {formData.timeSlot}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-1">
                <div>
                  <span className="text-charcoal-text/40 block uppercase tracking-widest text-[8px] font-bold">Já aplicou Botox?</span>
                  <span className="font-light text-charcoal-text">{formData.hadBotoxBefore ? "Sim, possui histórico" : "Não, primeira aplicação"}</span>
                </div>
                <div>
                  <span className="text-charcoal-text/40 block uppercase tracking-widest text-[8px] font-bold">Unidade Clínica</span>
                  <span className="font-light text-charcoal-text">Salvador – Iguatemi</span>
                </div>
              </div>
              {formData.notes && (
                <div className="pt-3 border-t border-black/5">
                  <span className="text-charcoal-text/40 block uppercase tracking-widest text-[8px] font-bold">Observações de Prontuário</span>
                  <p className="italic text-charcoal-text/80 font-light text-[11px] leading-relaxed">{formData.notes}</p>
                </div>
              )}
            </div>
          </div>

          {/* Action trigger list */}
          <div className="pt-4 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noreferrer"
              className="flex-1 py-4 bg-[#1a1a1a] hover:bg-black text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 rounded-none"
            >
              Confirmar Horário Via WhatsApp
            </a>
            <button
              onClick={handleCopyTicket}
              className="px-6 py-4 border border-black/15 bg-white text-charcoal-text hover:bg-brand-surface text-[10px] font-bold uppercase tracking-widest transition-all rounded-none flex items-center justify-center gap-2"
            >
              {copied ? "Copiado!" : "Copiar Ticket"}
              <Copy className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  treatmentId: "preventivo",
                  patientName: "",
                  patientEmail: "",
                  patientPhone: "",
                  date: "",
                  timeSlot: "",
                  hadBotoxBefore: false,
                  notes: ""
                });
              }}
              className="text-[9px] uppercase tracking-widest font-bold text-charcoal-text/60 underline hover:text-black transition-colors"
            >
              Novo Agendamento Clínico
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
