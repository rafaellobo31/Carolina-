/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from "react";
import {
  Sparkles,
  MapPin,
  Clock,
  Phone,
  Mail,
  ChevronRight,
  Star,
  Award,
  Menu,
  X,
  Instagram,
  ArrowUpRight,
  Info,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  MapIcon
} from "lucide-react";

import BeforeAfterSlider from "./components/BeforeAfterSlider";
import AestheticsQuiz from "./components/AestheticsQuiz";
import BookingSystem from "./components/BookingSystem";
import TreatmentBenefits from "./components/TreatmentBenefits";
// @ts-ignore
import imageSalvadorMap from "./assets/images/salvador_google_map_view_1780134294823.png";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [selectedRecommendedTreatment, setSelectedRecommendedTreatment] = useState<string>("");
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  // Address routing variables
  const [routeStartingPoint, setRouteStartingPoint] = useState<string>("");
  const [routeOutput, setRouteOutput] = useState<string | null>(null);

  // Direct image links from user template
  const imageDraCarolina =
    "https://lh3.googleusercontent.com/aida/ADBb0ugsDrsS4OOCoEdGZpS5HUuBk-InM0rPH5Dr2DPuKjn2fUepY5TlDFS682KMYK_shzRlCpaDsWhed9SVxXvjK6lVA2QjfZ54i8bLBOEppCgFOiCefPyb8dGLh81stJbAb_9fFCVk59I-t8ZymuaGPI5Km4P1-HSLQFK5T4wvSs0l96u7IUm5pIYZKQZ-JlgbCDCF_NOREuFY-4S3IFLENYtEdxOSvNRws9avEWTRpNK8YpjIr1JDeSNDag";
  const imageClinicInterior =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuC_hOZEyzbsee_K0_cnY6rl9wd2jTnwObmWlqz3nhd8UNAlv0hWkJGXi0uug0rLrgXstGBL6NUcLro_dyeeEODKWATTmLztquKlPF-0Zauyhs1F0yiLELquUMlhVkO4OSzH4Eln01ki1JryAKZeO69pZcvNuYC8u5mbdAUydeRpL-1V5A03MoOYHwfXL1sOmU6n75xHdPJUnzh9-IZfg0Yg6aofOyNUsJw05l3DE9KsWuEa-qnHrGRLcqzip5am_nOhjCw7ZKhlkg";
  const imageSyringePrecisely =
    "https://lh3.googleusercontent.com/aida-public/AB6AXuARGz7ECM_HuvUCoIMSx7Rf2CWn3SVGBpG0hc4D6dtV4z40b91rw3qUm_3kQNaLYoIcJFUeOQOptkx1nXMoUxkL5ve3JYLkUfoHes0Y1AADjniGyqZR2-G0F41K7_5RgiBCn56WAyhBTQS01h-RUr65f2wc3EU6XLNc_sPLFdV7MQKe7WCkl3Q9Pys5_7ICWL4a5H6llrHBpZMOGiAWeiGsV9g8Uq3FN4tm_BRC6gVIjREN1dPvyD0cREDLjGiRZvY1xtxRwi7atw";
  const imageErechimMap = imageSalvadorMap;

  // Navigation handlers
  const handleScrollToSegment = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  // Traçar Rota handler
  const handleCalculateRoute = (e: FormEvent) => {
    e.preventDefault();
    if (!routeStartingPoint.trim()) return;
    setRouteOutput(
      `Concluído! Rota partindo de "${routeStartingPoint}" até o Edifício WN (Iguatemi, Salvador): Siga pela Av. Antônio Carlos Magalhães. O edifício WN está localizado na região do Iguatemi (n° 3591), Salas 01 e 02. Há estacionamento rotativo privativo no local e total facilidade de acesso via principais avenidas de Salvador.`
    );
  };

  // FAQ array from the user requested content
  const faqData = [
    {
      q: "Quanto tempo dura o efeito do Botox?",
      a: "O efeito da toxina botulínica geralmente dura entre 4 a 6 meses, variando de acordo com o metabolismo individualizado de cada paciente e a força muscular tratada."
    },
    {
      q: "A aplicação dói?",
      a: "O desconforto é absolutamente mínimo. Utilizamos agulhas de engenharia extrafina importadas de calibre microscópico e, opcionalmente, resfriamento local e anestésicos tópicos."
    },
    {
      q: "Vou ficar com a expressão facial 'congelada'?",
      a: "Definitivamente não. O foco absoluto da Dra. Carolina é o 'Natural Look'. Buscamos relaxar as tensões excessivas mantendo os trejeitos naturais que compõem sua beleza única."
    },
    {
      q: "Quais os cuidados logo após o procedimento?",
      a: "Recomenda-se evitar deitar-se ou massagear a área facial nas primeiras 4 horas pós-procedimento. Atividades físicas pesadas devem ser evitadas somente no dia da aplicação."
    }
  ];

  return (
    <div className="bg-brand-surface min-h-screen font-sans selection:bg-[#1a1a1a] selection:text-white">
      {/* Dynamic Header Floating Menu */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#faf8f5]/90 backdrop-blur-md border-b border-black/10 h-20 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 flex justify-between items-center">
          <div
            onClick={() => handleScrollToSegment("hero-home")}
            className="cursor-pointer flex items-center gap-1.5"
            id="brand-logo-trigger"
          >
            <span className="text-base lg:text-lg font-bold font-serif text-black uppercase tracking-widest">
              Dra. Carolina Ferreira
            </span>
          </div>

          {/* Desktop Links (Editorial tracking) */}
          <div className="hidden lg:flex items-center gap-6">
            <button
              onClick={() => handleScrollToSegment("about-doctor")}
              className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]/70 hover:text-black transition-colors cursor-pointer"
            >
              Sobre a Dra.
            </button>
            <button
              onClick={() => handleScrollToSegment("treatments-benefits")}
              className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]/70 hover:text-black transition-colors cursor-pointer"
            >
              Procedimentos
            </button>
            <button
              onClick={() => handleScrollToSegment("simulator-box")}
              className="text-[10px] font-bold uppercase tracking-widest text-black border-b border-black/40 pb-0.5 cursor-pointer"
            >
              Simulador
            </button>
            <button
              onClick={() => handleScrollToSegment("quiz-assessment")}
              className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]/70 hover:text-black transition-colors cursor-pointer"
            >
              Autoanálise
            </button>
            <button
              onClick={() => handleScrollToSegment("faq-accordion")}
              className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]/70 hover:text-black transition-colors cursor-pointer"
            >
              Dúvidas
            </button>
            <button
              onClick={() => handleScrollToSegment("location-and-route")}
              className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]/70 hover:text-black transition-colors cursor-pointer"
            >
              Localização
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleScrollToSegment("booking-system-anchor")}
              className="px-5 py-2.5 border border-black text-[#1a1a1a] font-bold text-[10px] tracking-widest uppercase hover:bg-black hover:text-white transition-all rounded-none cursor-pointer"
            >
              Agendar Consulta
            </button>
          </div>

          {/* Mobile responsive toggle control */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-black hover:text-black/75 flex items-center cursor-pointer"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu overlay */}
        {mobileMenuOpen && (
          <div className="absolute top-20 left-0 right-0 bg-[#faf8f5] border-b border-black/10 flex flex-col p-6 space-y-4 shadow-xl lg:hidden">
            <button
              onClick={() => handleScrollToSegment("about-doctor")}
              className="text-left py-2 text-[10px] font-bold tracking-widest text-[#1a1a1a] uppercase"
            >
              Sobre a Dra.
            </button>
            <button
              onClick={() => handleScrollToSegment("treatments-benefits")}
              className="text-left py-2 text-[10px] font-bold tracking-widest text-[#1a1a1a] uppercase"
            >
              Procedimentos
            </button>
            <button
              onClick={() => handleScrollToSegment("simulator-box")}
              className="text-left py-2 text-[10px] font-bold tracking-widest text-black uppercase"
            >
              Simulador Visual
            </button>
            <button
              onClick={() => handleScrollToSegment("quiz-assessment")}
              className="text-left py-2 text-[10px] font-bold tracking-widest text-[#1a1a1a] uppercase"
            >
              Autoanálise de Pele
            </button>
            <button
              onClick={() => handleScrollToSegment("faq-accordion")}
              className="text-left py-2 text-[10px] font-bold tracking-widest text-[#1a1a1a] uppercase"
            >
              Perguntas Frequentes
            </button>
            <button
              onClick={() => handleScrollToSegment("location-and-route")}
              className="text-left py-2 text-[10px] font-bold tracking-widest text-[#1a1a1a] uppercase"
            >
              Localização
            </button>
            <button
              onClick={() => handleScrollToSegment("booking-system-anchor")}
              className="w-full py-3 bg-black text-white text-[10px] font-bold tracking-widest text-center uppercase rounded-none mt-2 block"
            >
              PRE-AGENDAR AGORA
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="hero-home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero left content space */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white rounded-none">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span className="text-[9px] font-mono font-bold uppercase tracking-[0.2em]">
                Excelência Estética & Rigor Médico
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif text-charcoal-text font-normal leading-[1.1] tracking-tight">
              Realce sua beleza natural com <span className="text-black italic">sofisticação e precisão</span>
            </h1>

            <p className="text-sm sm:text-base text-charcoal-text/80 max-w-xl leading-relaxed font-light">
              Tratamentos individuais utilizando as mais avançadas técnicas de aplicação de Toxina Botulínica, liderados pela Dra. Carolina de forma humanizada para obter resultados surpreendentemente rejuvenescidos e naturais.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => handleScrollToSegment("booking-system-anchor")}
                className="px-8 py-4 bg-[#1a1a1a] text-white hover:bg-black font-bold text-[10px] tracking-widest uppercase transition-all rounded-none duration-200 cursor-pointer"
              >
                Agendar Consulta Médica
              </button>
              <button
                onClick={() => handleScrollToSegment("simulator-box")}
                className="px-8 py-4 border border-black/20 text-[#1a1a1a] hover:bg-black/5 font-bold text-[10px] tracking-widest uppercase transition-all rounded-none duration-200 cursor-pointer"
              >
                Simular Efeito da Pele
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-black/10 max-w-lg">
              <div>
                <span className="block text-2xl font-bold font-serif text-black leading-none">100%</span>
                <span className="text-[9px] font-bold text-black/50 tracking-widest uppercase block mt-1.5">
                  Natural Look
                </span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-serif text-black leading-none">Iguatemi</span>
                <span className="text-[9px] font-bold text-black/50 tracking-widest uppercase block mt-1.5">
                  Espaço Clínico BA
                </span>
              </div>
              <div>
                <span className="block text-2xl font-bold font-serif text-black leading-none">UFBA</span>
                <span className="text-[9px] font-bold text-black/50 tracking-widest uppercase block mt-1.5">
                  Legado e Estudo
                </span>
              </div>
            </div>
          </div>

          {/* Hero right image layout */}
          <div className="lg:col-span-5 relative group">
            <div className="relative overflow-hidden aspect-[4/5] border border-black/10 bg-brand-surface rounded-none">
              <img
                alt="Dra. Carolina de Oliveira Lima Ferreira"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.02]"
                src={imageDraCarolina}
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Float badge representing official credentials */}
            <div className="absolute bottom-6 -left-6 bg-white p-6 shadow-xl border border-black/10 hidden md:block z-10 rounded-none animate-fadeIn">
              <div className="flex items-center gap-1.5 mb-1 text-black font-serif font-bold text-base">
                <Award className="w-4 h-4 text-black" />
                Dra. Carolina Ferreira
              </div>
              <p className="text-[9px] uppercase tracking-widest font-mono text-black/60 font-bold">
                CRM BA 41433
              </p>
              <p className="text-[9px] uppercase tracking-widest font-mono text-black/60 font-medium">
                RQE 27310
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Core Benefits Section */}
      <section id="treatments-benefits" className="py-20 bg-[#f5f2ed] border-y border-black/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold mb-3">
              Pilares de Atuação
            </span>
            <h2 className="text-3xl lg:text-4xl font-serif text-charcoal-text font-semibold">
              A Ciência por trás do Rejuvenescimento
            </h2>
            <p className="text-sm text-charcoal-text/70 mt-3 leading-relaxed font-light">
              O planejar preciso de cada ponto muscular do rosto garante que a toxina atue com eficiência máxima na devolução de harmonia, frescor e luminosidade.
            </p>
          </div>

          <TreatmentBenefits />
        </div>
      </section>

      {/* Interactive Facial Simulator Box */}
      <section id="simulator-box" className="py-20 bg-white border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold mb-3">
              Interatividade & Resultados
            </span>
            <h3 className="text-3xl font-serif text-charcoal-text font-bold">
              Simulador Visual da Pele
            </h3>
            <p className="text-sm text-charcoal-text/70 mt-3 leading-relaxed font-light">
              Visualize como cada ponto específico reage ao relaxamento sutil, agindo de forma imperceptível e mantendo vivas as expressões.
            </p>
          </div>

          <BeforeAfterSlider />
        </div>
      </section>

      {/* About the Doctor */}
      <section id="about-doctor" className="py-20 bg-[#efede8]/40 border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[3/4] overflow-hidden border border-black/10 bg-brand-surface rounded-none">
                <img
                  alt="Dra. Carolina Ferreira no consultório"
                  className="w-full h-full object-cover"
                  src={imageDraCarolina}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-none border border-black/10 max-w-xs hidden sm:block">
                <p className="text-charcoal-text font-serif italic text-sm leading-relaxed">
                  "A harmonização de verdade preserva quem você é. É a união ideal entre estudo científico rigoroso e bom gosto estético."
                </p>
              </div>
            </div>

            {/* Explanations Column */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold">
                Corpo Clínico & Responsabilidade
              </span>
              <h2 className="text-3xl lg:text-4xl font-serif text-charcoal-text font-bold">
                Dra. Carolina Oliveira Lima Ferreira
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-charcoal-text/80 leading-relaxed font-light">
                <p>
                  Com uma rica e consolidada trajetória acadêmica e profissional de medicina graduada pela prestigiosa{" "}
                  <strong className="font-semibold text-black">Universidade Federal da Bahia (UFBA)</strong>, a Dra. Carolina atua com uma conduta pautada por altíssimo rigor clínico e sensibilidade estética apurada.
                </p>
                <p>
                  A estrita segurança de seus pacientes é mantida como premissa absoluta. Portadora dos registros oficiais{" "}
                  <strong className="font-semibold text-black">CRM BA 41433</strong> e <strong className="font-semibold text-black">RQE 27310</strong>, sua conduta profissional prioriza o uso de técnicas milimetricamente ajustadas às dinâmicas faciais, ressaltando o que há de melhor em cada olhar.
                </p>

                <ul className="space-y-3.5 pt-4 text-xs sm:text-sm">
                  <li className="flex items-start gap-3">
                    <span className="text-black text-md shrink-0">•</span>
                    <span>Graduada com distinção em Medicina pela Universidade Federal da Bahia.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-black text-md shrink-0">•</span>
                    <span>Especialização técnica focada em cosmiatria e procedimentos injetáveis.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-black text-md shrink-0">•</span>
                    <span>Estudos continuados em técnicas avançadas de naturalidade facial (Natural Look).</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Self-Assessment Diagnostic Quiz */}
      <section id="quiz-assessment" className="py-20 bg-white border-b border-black/10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold mb-3">
              Apoio Clínico Inicial
            </span>
            <h3 className="text-3xl font-serif text-charcoal-text font-bold">
              Descubra seu Protocolo de Pele Ideal
            </h3>
            <p className="text-sm text-charcoal-text/70 mt-3 leading-relaxed font-light">
              Responda a quatro perguntas dinâmicas e receba uma orientação inicial sobre quais áreas e dosagens são mais adequadas ao seu perfil biológico.
            </p>
          </div>

          <AestheticsQuiz onSelectRecommendedTreatment={setSelectedRecommendedTreatment} />
        </div>
      </section>

      {/* Spa Gallery Bento Panel */}
      <section className="py-20 bg-[#f5f2ed] border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold">
                Estrutura Premium de Saúde
              </span>
              <h2 className="text-3xl font-serif text-charcoal-text font-semibold leading-tight">
                Ambiente acolhedor projetado para o seu absoluto bem-estar
              </h2>
              <p className="text-sm text-charcoal-text/75 leading-relaxed font-light">
                Nossa clínica em Salvador foi desenhada para se distanciar da estética fria dos hospitais comuns. Unimos o conforto absoluto de um spa boutique com as máximas exigências técnicas de esterilização e equipamentos médicos de padrão internacional.
              </p>
            </div>
            <div className="overflow-hidden border border-black/10 aspect-video bg-brand-surface rounded-none">
              <img
                alt="Ambiente elegante e confortável com tons nudes da Clínica"
                className="w-full h-full object-cover"
                src={imageClinicInterior}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="overflow-hidden border border-black/10 aspect-square lg:order-2 bg-brand-surface rounded-none">
              <img
                alt="Seringa de aplicação precisa de toxina botulínica"
                className="w-full h-full object-cover"
                src={imageSyringePrecisely}
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="space-y-6 lg:order-1">
              <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold">
                Cuidado Avançado
              </span>
              <h2 className="text-3xl font-serif text-charcoal-text font-semibold">
                Precisão técnica e conforto refinado
              </h2>
              <p className="text-sm text-charcoal-text/75 leading-relaxed font-light">
                Utilizamos agulhas especiais importadas de calibre microscópico. Nosso protocolo de excelência conta com analgesia vibratória sensorial e resfriamento local térmico instantâneo, minimizando as reações comuns da pele e garantindo uma sessão serena.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-5 bg-white border border-black/10 rounded-none shadow-none">
                  <span className="block text-2xl font-bold font-serif text-black leading-none">15 min</span>
                  <span className="block text-[9px] uppercase tracking-wider font-bold text-black/50 mt-2">
                    Duração Média
                  </span>
                </div>
                <div className="p-5 bg-white border border-black/10 rounded-none shadow-none">
                  <span className="block text-2xl font-bold font-serif text-black leading-none">72 horas</span>
                  <span className="block text-[9px] uppercase tracking-wider font-bold text-black/50 mt-2">
                    Início do Efeito
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Scheduler Interface */}
      <section className="py-20 bg-white border-b border-black/10">
        <div id="booking-section-wrapper" className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold mb-3">
              Pré-Agendamento Facilitado
            </span>
            <h2 className="text-3xl font-serif text-charcoal-text font-bold">
              Reserve seu momento com segurança
            </h2>
            <p className="text-sm text-charcoal-text/70 mt-3 leading-relaxed font-light">
              Selecione o procedimento de sua preferência abaixo, defina o dia/hora ideal e preencha seus canais de contato. Nossa recepção validará seu ticket rapidamente pelo WhatsApp.
            </p>
          </div>

          <BookingSystem preSelectedTreatment={selectedRecommendedTreatment} />
        </div>
      </section>

      {/* Patient Testimonials Review Slider */}
      <section className="py-20 bg-[#f5f2ed] border-b border-black/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold mb-3">
              Relatos Espontâneos
            </span>
            <h3 className="text-3xl font-serif text-charcoal-text font-semibold">
              Confiança Devolvida de Forma Saudável
            </h3>
            <p className="text-sm text-charcoal-text/70 mt-3 leading-relaxed font-light">
              Confira opiniões reais de pacientes atendidos em Salvador, constatando o conforto e a discrição no pós-procedimento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 border border-black/10 rounded-none space-y-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-black fill-current" />
                ))}
              </div>
              <p className="text-xs text-charcoal-text/80 italic font-light leading-relaxed">
                "Procurei a Dra. Carolina para aliviar minhas fortes rugas dinâmicas na testa. Meu medo era ficar artificial ou sem expressão, mas o resultado foi incrível! Continuo sorrindo igual, mas muito mais descansada."
              </p>
              <div className="pt-2 border-t border-black/5">
                <span className="block text-xs font-bold font-serif text-charcoal-text">Isadora Schmidt</span>
                <span className="block text-[9px] text-[#1a1a1a]/55 uppercase tracking-widest mt-1 font-bold">
                  Paciente, 34 anos • Baby Botox
                </span>
              </div>
            </div>

            <div className="bg-white p-8 border border-black/10 rounded-none space-y-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-black fill-current" />
                ))}
              </div>
              <p className="text-xs text-charcoal-text/80 italic font-light leading-relaxed">
                "Além da questão de rugas faciais, o protocolo para bruxismo e cefaleia tensional que ela realizou mudou minha qualidade de vida. Atendimento médico impecável, explicativo e carinhoso do início ao fim."
              </p>
              <div className="pt-2 border-t border-black/5">
                <span className="block text-xs font-bold font-serif text-charcoal-text">Rafael Lobo Ferreira</span>
                <span className="block text-[9px] text-[#1a1a1a]/55 uppercase tracking-widest mt-1 font-bold">
                  Paciente, 41 anos • Botox Terapêutico
                </span>
              </div>
            </div>

            <div className="bg-white p-8 border border-black/10 rounded-none space-y-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 text-black fill-current" />
                ))}
              </div>
              <p className="text-xs text-charcoal-text/80 italic font-light leading-relaxed">
                "Tinha pavor de agulhas e sempre adiei o Botox preventivo. A Dra. Carolina e sua equipe usaram recursos de vibração e resfriamento que fizeram o procedimento passar despercebido. Excelente clínica!"
              </p>
              <div className="pt-2 border-t border-black/5">
                <span className="block text-xs font-bold font-serif text-charcoal-text">Juliana S. Moreira</span>
                <span className="block text-[9px] text-[#1a1a1a]/55 uppercase tracking-widest mt-1 font-bold">
                  Paciente, 29 anos • Botox Preventivo
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq-accordion" className="py-20 bg-white border-b border-black/10">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold mb-3">
              Dúvidas Frequentes
            </span>
            <h2 className="text-3xl font-serif text-charcoal-text font-bold">
              Esclarecimentos Médicos Científicos
            </h2>
          </div>

          <div className="space-y-4">
            {faqData.map((item, index) => {
              const isOpen = faqOpenIndex === index;
              return (
                <div
                  key={index}
                  className={`border p-6 transition-all duration-300 cursor-pointer select-none rounded-none ${
                    isOpen
                      ? "bg-[#efede8]/60 border-black"
                      : "bg-[#faf8f5] border-black/10 hover:border-black/30"
                  }`}
                  onClick={() => setFaqOpenIndex(isOpen ? null : index)}
                >
                  <div className="flex justify-between items-center gap-4">
                    <span className="font-serif font-bold text-sm sm:text-base text-charcoal-text text-left">
                      {item.q}
                    </span>
                    <span
                      className={`text-black transition-transform duration-300 text-sm font-bold ${
                        isOpen ? "rotate-90" : ""
                      }`}
                    >
                      {isOpen ? "✕" : "＋"}
                    </span>
                  </div>
                  {isOpen && (
                    <div className="mt-4 text-xs sm:text-sm text-charcoal-text/80 leading-relaxed text-left font-light animate-fadeIn">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location, Contact & Map Section */}
      <section id="location-and-route" className="py-20 bg-[#f5f2ed] border-t border-black/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-none border border-black/10 grid grid-cols-1 lg:grid-cols-12">
            {/* Info and Router trigger left columns */}
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
              <div className="space-y-6">
                <span className="text-[10px] bg-black text-white uppercase tracking-[0.2em] px-3.5 py-1 inline-block rounded-none font-mono font-bold">
                  Sinta-se em Casa
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif text-charcoal-text font-bold leading-tight">
                  Venha conhecer nosso refúgio de beleza
                </h3>

                <div className="space-y-5 pt-2">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-black shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-black uppercase tracking-widest">
                        Endereço Físico
                      </p>
                      <p className="text-xs text-charcoal-text/80 font-light mt-1">
                        Av. Antônio Carlos Magalhães, 3591, Edifício WN – Salas 01 e 02, Iguatemi, Salvador – BA
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-black shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-black uppercase tracking-widest">
                        Horário de Atendimento
                      </p>
                      <p className="text-xs text-charcoal-text/80 font-light mt-1">
                        Segunda a Sexta: 09:00h - 19:00h (Agendamentos com hora marcada)
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-black shrink-0 mt-0.5" />
                    <div>
                      <p className="text-[10px] font-bold text-black uppercase tracking-widest">
                        Contato de Recepção / WhatsApp
                      </p>
                      <p className="text-xs text-charcoal-text/80 font-light mt-1">
                        (71) 99999-9999 | contato@carolinaferreira.com.br
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic route calculations widget */}
              <div className="mt-8 pt-6 border-t border-black/10 space-y-4">
                <div>
                  <h4 className="text-[10px] text-black font-bold uppercase tracking-widest mb-1">
                    Traçar Minha Rota
                  </h4>
                  <p className="text-xs text-charcoal-text/70 font-light leading-relaxed">
                    Insira de qual bairro ou ponto de Salvador você está vindo para visualizar as instruções detalhadas:
                  </p>
                </div>

                <form onSubmit={handleCalculateRoute} className="flex gap-2">
                  <input
                    type="text"
                    value={routeStartingPoint}
                    onChange={(e) => setRouteStartingPoint(e.target.value)}
                    placeholder="Ex: Pituba, Caminho das Árvores, Barra, Brotas"
                    className="flex-1 bg-white text-xs text-charcoal-text px-4 py-2.5 border border-black/20 rounded-none focus:outline-none focus:border-black"
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-black text-white hover:bg-black/90 text-[10px] font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer"
                  >
                    Calcular
                  </button>
                </form>

                {routeOutput && (
                  <div className="p-4 bg-[#f5f2ed] border border-black/10 text-xs text-charcoal-text/85 rounded-none leading-relaxed animate-fadeIn">
                    {routeOutput}
                  </div>
                )}
              </div>
            </div>

            {/* Visual clinic map rendering and layout right columns - Click to open Google Maps */}
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Av.+Ant%C3%B4nio+Carlos+Magalh%C3%A3es,+3591+-+Iguatemi,+Salvador+-+BA"
              target="_blank"
              rel="noreferrer"
              className="lg:col-span-6 h-96 lg:h-auto min-h-[400px] relative bg-brand-surface-container block hover:opacity-95 transition-opacity cursor-pointer group border-l border-black/10 overflow-hidden"
              title="Clique para abrir e traçar rota no Google Maps"
            >
              <img
                alt="Mapa da localização em Iguatemi, Salvador BA da clínica"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                src={imageErechimMap}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/0" />

              {/* Location pin accent */}
              <div className="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 border border-black/10 bg-white p-4 rounded-none shadow-md z-10 flex flex-col items-center justify-center animate-pulse group-hover:scale-105 transition-all">
                <MapPin className="w-8 h-8 text-black" fill="#ffffff" />
                <span className="text-[7px] uppercase font-bold tracking-widest text-[#1a1a1a]/70 mt-1 font-mono">Abrir no Maps</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Modern Footer section */}
      <footer className="bg-black text-[#faf8f5] pt-20 pb-10 border-t border-black/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo brand intro */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <span className="text-base font-bold font-serif text-white tracking-widest uppercase block">
              Dra. Carolina Ferreira
            </span>
            <p className="text-xs opacity-70 leading-relaxed max-w-sm font-light">
              Dedicada à arte da estética médica de alta performance, transformando vidas através de planejamento meticuloso, sensibilidade artística e restabelecimento da harmonia original da pele.
            </p>

            <div className="flex gap-4 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-none border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                aria-label="Instagram da clínica"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/5554999999999"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-none border border-white/20 flex items-center justify-center hover:bg-[#25D366] hover:border-[#25D366] transition-all duration-300"
                aria-label="WhatsApp direto"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links col */}
          <div className="space-y-4">
            <h4 className="text-[10px] text-white uppercase tracking-[0.2em] font-extrabold">
              Links Clínicos
            </h4>
            <ul className="space-y-2 text-xs opacity-80 font-light">
              <li>
                <button
                  onClick={() => handleScrollToSegment("about-doctor")}
                  className="hover:text-white hover:underline transition-all cursor-pointer"
                >
                  Sobre a Dra. Carolina
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollToSegment("treatments-benefits")}
                  className="hover:text-white hover:underline transition-all cursor-pointer"
                >
                  Procedimentos Estéticos
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollToSegment("simulator-box")}
                  className="hover:text-white hover:underline transition-all cursor-pointer"
                >
                  Simulador de Pele
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleScrollToSegment("booking-system-anchor")}
                  className="hover:text-white hover:underline transition-all cursor-pointer"
                >
                  Portal do Paciente (Consulta)
                </button>
              </li>
            </ul>
          </div>

          {/* Legal notes & registries col */}
          <div className="space-y-4">
            <h4 className="text-[10px] text-white uppercase tracking-[0.2em] font-extrabold">
              Conselho Regional
            </h4>
            <ul className="space-y-2 text-xs opacity-80 font-light">
              <li>
                <span className="block text-white font-medium">CRM BA 41433 / RQE 27310</span>
              </li>
              <li>
                <span className="block text-white font-medium">Registro Profissional Ativo</span>
              </li>
              <li className="pt-2">
                <span className="text-[9px] opacity-65 uppercase block font-mono">Formação Original</span>
                <span className="text-xs text-white">Universidade Federal da Bahia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-white/10 pt-8 text-center md:text-left text-[11px] opacity-50 flex flex-col md:flex-row justify-between gap-4 font-light">
          <p>© 2026 Clínica Dra. Carolina Oliveira Lima Ferreira. Todos os direitos reservados de imagem e registro.</p>
          <p>Responsável Técnica: Dra. Carolina Oliveira Lima Ferreira (Medicina UFBA)</p>
        </div>
      </footer>

      {/* Smooth Quick floating WhatsApp CTA button */}
      <a
        href="https://wa.me/5554999999999"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-black text-white rounded-none border border-white/10 flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-transform z-40 group"
        aria-label="Falar no WhatsApp para agendar"
      >
        <MessageSquare className="w-5 h-5 text-white" />
        <span className="absolute right-16 border border-black/10 bg-white text-charcoal-text px-3 py-1.5 rounded-none text-[10px] font-bold uppercase tracking-widest whitespace-nowrap shadow-none opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden md:block">
          Fale Conosco
        </span>
      </a>
    </div>
  );
}
