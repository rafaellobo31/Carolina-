/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, CheckCircle, Flame } from "lucide-react";
import { QuizQuestion, QuizResult } from "../types";

interface AestheticsQuizProps {
  onSelectRecommendedTreatment: (treatmentName: string) => void;
}

export default function AestheticsQuiz({ onSelectRecommendedTreatment }: AestheticsQuizProps) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState<boolean>(false);

  const questions: QuizQuestion[] = [
    {
      id: "area",
      text: "Qual região da face mais atrai o seu cuidado ou preocupação atual?",
      options: [
        { text: "Rugas da testa (linhas horizontais de expressão)", value: "testa", score: 1 },
        { text: "Área dos olhos (famosos 'pés de galinha')", value: "olhos", score: 2 },
        { text: "Glabela (rugas de bravura entre as sobrancelhas)", value: "glabela", score: 3 },
        { text: "Efeito lifting geral do olhar ou contorno", value: "lifting", score: 4 }
      ]
    },
    {
      id: "severity",
      text: "Como você definiria a profundidade das linhas nessa área?",
      options: [
        { text: "Invisíveis em repouso, mas começam a aparecer ao sorrir ou me expressar", value: "dinamicas", score: 1, description: "Indica estágio ideal para Botox Preventivo." },
        { text: "Ressaltadas discretamente mesmo quando estou sem expressar nenhuma reação", value: "intermediarias", score: 2, description: "Indicado para suavização de linhas estáticas iniciais." },
        { text: "Profundas e nitidamente marcadas no espelho mesmo sem qualquer movimento facial", value: "estaticas", score: 3, description: "Requer aplicação com preenchimento associado ou técnica de alta densidade." }
      ]
    },
    {
      id: "expectation",
      text: "Qual é o seu objetivo estético número um?",
      options: [
        { text: "Garantir que as marcas dinâmicas não se transformem em rugas permanentes", value: "prevenir", score: 1 },
        { text: "Diminuir o cansaço aparente do rosto de forma natural e sem congelar", value: "rejuvenescer", score: 2 },
        { text: "Desejo uma melhora na harmonia do sorriso ou elevação sutil dos cantos", value: "harmonizar", score: 3 }
      ]
    },
    {
      id: "age",
      text: "Qual é a sua faixa etária atual?",
      options: [
        { text: "20 a 30 anos (foco precoce/anti-idade)", value: "jovem", score: 1 },
        { text: "31 a 45 anos (suavização e prevenção ativa)", value: "intermediario", score: 2 },
        { text: "Acima de 46 anos (restauração e volume fisiológico)", value: "maduro", score: 3 }
      ]
    }
  ];

  const handleSelectOption = (score: number) => {
    const qId = questions[currentStep].id;
    setAnswers({ ...answers, [qId]: score });

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      calculateResult();
    }
  };

  const calculateResult = () => {
    setShowResult(true);
  };

  const resetQuiz = () => {
    setCurrentStep(0);
    setAnswers({});
    setShowResult(false);
  };

  const getResultProfile = (): QuizResult => {
    const areaScore = answers["area"] || 1;
    const severityScore = answers["severity"] || 1;
    const expectationScore = answers["expectation"] || 1;
    const ageScore = answers["age"] || 1;

    const total = areaScore + severityScore + expectationScore + ageScore;

    if (total <= 6) {
      return {
        title: "Protocolo Preventivo Baby-Botox",
        subtitle: "Manutenção da Juventude Celular",
        description: "Seu perfil apresenta rugas puramente dinâmicas e excelentes níveis de hidratação. O Baby-Botox é ideal para você: doses suaves focadas no terço superior para evitar o aparecimento das marcas horizontais antes que virem rugas estáticas.",
        recommendedInterval: "4 a 6 meses",
        careTips: [
          "Aplicação de microdoses conservadoras com aspecto natural.",
          "Foco preventivo na testa e linhas glabelares discretas.",
          "Utilização de protetor solar diário FPS 50+ com antioxidantes.",
          "Altamente recomendado para manutenção preventiva."
        ]
      };
    } else if (total <= 10) {
      return {
        title: "Protocolo Natural Look Rejuvenescimento",
        subtitle: "Harmonização de Linhas Ativas",
        description: "Suas marcas de expressão estão em transição de dinâmicas para estáticas. Recomendamos uma aplicação estratégica total na testa, glabela e sulcos circundantes para relaxar a contração frequente do olhar e dar um aspecto estimulante de pele descansada.",
        recommendedInterval: "4 a 5 meses",
        careTips: [
          "Aplicação em pontos de harmonização com relaxamento muscular controlado.",
          "Associação recomendada de Skinboosters para profunda hidratação local.",
          "Duração estimada de resultados em média de 150 dias.",
          "Trata e previne rugas estáticas na região periocular (pés de galinha)."
        ]
      };
    } else {
      return {
        title: "Protocolo Reestruturante Restaurador",
        subtitle: "Suavização Avançada e Elevação Facial",
        description: "As rugas estáticas já começam a marcar o contorno mesmo sem movimento. O protocolo ideal consiste no relaxamento muscular integral das forças depressoras da face associado opcionalmente a bioestimuladores para restaurar a firmeza e conferir sustentação sutil do olhar.",
        recommendedInterval: "4 meses",
        careTips: [
          "Aplicação voltada para controle de forças de repouso e marcas duradouras.",
          "Prevenção do agravamento de sulcos profundos.",
          "Estimular a síntese de colágeno local por meio de técnicas conjugadas.",
          "Resultado visual limpo, preservando a identidade e expressões."
        ]
      };
    }
  };

  const result = getResultProfile();

  const handleBookingTrigger = () => {
    onSelectRecommendedTreatment(result.title);
    const bookingElement = document.getElementById("booking-system-anchor");
    if (bookingElement) {
      bookingElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="self-assessment-quiz" className="bg-brand-surface p-6 lg:p-12 border border-black/10">
      {!showResult ? (
        <div className="space-y-6">
          {/* Header Progress */}
          <div className="flex justify-between items-center text-[10px] uppercase tracking-[0.2em] font-normal text-charcoal-text/60">
            <span>Passo {currentStep + 1} de {questions.length}</span>
            <span className="text-black font-bold">Autoanálise de Pele</span>
          </div>

          <div className="w-full bg-[#1a1a1a]/10 h-[2px]">
            <div
              className="bg-[#1a1a1a] h-full transition-all duration-500"
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            <h3 className="text-xl lg:text-3xl font-serif text-charcoal-text leading-tight font-semibold italic">
              {questions[currentStep].text}
            </h3>
          </div>

          {/* Options list */}
          <div className="grid grid-cols-1 gap-3 pt-2">
            {questions[currentStep].options.map((opt, oIndex) => (
              <button
                key={oIndex}
                onClick={() => handleSelectOption(opt.score)}
                className="w-full text-left p-5 border border-black/10 bg-white hover:bg-brand-surface hover:border-black/30 transition-all duration-300 group focus:outline-none"
              >
                <div className="flex justify-between items-center">
                  <span className="text-xs sm:text-sm font-medium text-charcoal-text block group-hover:text-black transition-colors">
                    {opt.text}
                  </span>
                  <ArrowRight className="w-4 h-4 text-black opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all shrink-0" />
                </div>
                {opt.description && (
                  <p className="text-xs text-charcoal-text/60 mt-2 font-light leading-relaxed">
                    {opt.description}
                  </p>
                )}
              </button>
            ))}
          </div>

          {/* Back button */}
          {currentStep > 0 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="mt-4 flex items-center gap-1.5 text-[9px] uppercase tracking-widest font-bold text-charcoal-text/75 hover:text-black transition-colors focus:outline-none"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Voltar ao passo anterior
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Result visual layout */}
          <div className="text-center pb-2">
            <div className="w-10 h-10 border border-black/10 flex items-center justify-center mx-auto mb-3">
              <div className="w-2 h-2 bg-[#1a1a1a] rounded-full"></div>
            </div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-black/50 block font-bold">
              Resultado Pré-Avaliação
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif text-charcoal-text font-bold mt-1.5 italic">
              {result.title}
            </h3>
            <p className="text-xs text-charcoal-text/50 uppercase tracking-widest font-bold mt-1">
              • {result.subtitle} •
            </p>
          </div>

          {/* Deep Description */}
          <p className="text-xs sm:text-sm text-charcoal-text/80 leading-relaxed text-center max-w-xl mx-auto font-light">
            {result.description}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 border border-black/10">
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/50 block">
                Indicação de Intervalo
              </span>
              <div className="text-xl font-bold text-black font-serif italic">
                {result.recommendedInterval}
              </div>
              <p className="text-[11px] text-charcoal-text/60 font-light leading-relaxed">
                Frequência recomendada para manter os resultados perfeitamente lisos e elegantes sem acumular estresse muscular.
              </p>
            </div>

            <div className="space-y-2 border-t md:border-t-0 md:border-l border-black/5 pt-4 md:pt-0 md:pl-6">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-charcoal-text/50 block">
                Diretrizes de Aplicação:
              </span>
              <ul className="space-y-2 text-[11px] text-charcoal-text/80">
                {result.careTips.map((tip, tIdx) => (
                  <li key={tIdx} className="flex items-start gap-1.5">
                    <span className="text-black font-bold shrink-0">•</span>
                    <span className="font-light">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 justify-center">
            <button
              onClick={handleBookingTrigger}
              className="px-6 py-3.5 bg-black hover:bg-black/90 text-white text-[10px] font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Solicitar Recomendação no Agendamento
            </button>
            <button
              onClick={resetQuiz}
              className="px-6 py-3.5 border border-black/10 bg-white hover:bg-brand-surface text-charcoal-text text-[10px] font-bold uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refazer Autoavaliação
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
