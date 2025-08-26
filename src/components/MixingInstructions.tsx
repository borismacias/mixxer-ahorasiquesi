import React, { useState } from 'react';
import { ChevronLeft, Play, ArrowRight, CheckCircle, Volume2 } from 'lucide-react';
import { Product } from '../types';

interface MixingInstructionsProps {
  products: Product[];
  hectares: number;
  tankCapacity: number;
  mixingRepetitions: number;
  onComplete: () => void;
  onBack: () => void;
}

interface MixingStep {
  id: number;
  title: string;
  description: string;
  icon: string;
  audioText: string;
}

const MixingInstructions: React.FC<MixingInstructionsProps> = ({
  products,
  hectares,
  tankCapacity,
  mixingRepetitions,
  onComplete,
  onBack,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepCompleted, setStepCompleted] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const generateSteps = (): MixingStep[] => {
    const steps: MixingStep[] = [
      {
        id: 1,
        title: "Preparar Equipo",
        description: `Limpia tu tanque de ${tankCapacity}L y asegúrate de que todo el equipo esté listo. Llena el tanque con ${tankCapacity / 2}L de agua.`,
        icon: "🧽",
        audioText: `Paso uno. Prepara tu equipo. Limpia tu tanque de ${tankCapacity} litros completamente y asegúrate de que todo el equipo esté listo. Llena el tanque con ${tankCapacity / 2} litros de agua.`,
      },
      {
        id: 2,
        title: "Verificar Calidad del Agua",
        description: "Prueba el pH y la calidad del agua. Ajusta si es necesario para una mezcla óptima.",
        icon: "💧",
        audioText: "Paso dos. Verifica la calidad del agua. Prueba el pH y la calidad del agua. Ajusta si es necesario para obtener resultados óptimos de mezcla.",
      },
    ];

    // Add product-specific steps
    products.forEach((product, index) => {
      const amountPerMix = product.amount / mixingRepetitions;
      steps.push({
        id: steps.length + 1,
        title: `Agregar ${product.name}`,
        description: `Agrega lentamente ${amountPerMix.toFixed(1)} ${product.unit} de ${product.name} por cada mezcla. Mezcla completamente por 2-3 minutos.`,
        icon: product.type === 'fertilizer' ? '🌱' : product.type === 'herbicide' ? '🍀' : product.type === 'fungicide' ? '🛡️' : '📦',
        audioText: `Paso ${steps.length + 1}. Agregar ${product.name}. Agrega lentamente ${amountPerMix.toFixed(1)} ${product.unit} de ${product.name} por cada mezcla. Mezcla completamente por dos a tres minutos.`,
      });
    });

    steps.push({
      id: steps.length + 1,
      title: "Adición Final de Agua",
      description: `Agrega el agua restante hasta completar los ${tankCapacity}L. Mezcla por 2 minutos finales.`,
      icon: "💦",
      audioText: `Paso final. Agrega el agua restante hasta completar los ${tankCapacity} litros. Mezcla por dos minutos finales.`,
    });

    if (mixingRepetitions > 1) {
      steps.push({
        id: steps.length + 1,
        title: "Repetir Proceso",
        description: `Esta es la mezcla 1 de ${mixingRepetitions}. Repite todo el proceso ${mixingRepetitions - 1} veces más para cubrir toda el área.`,
        icon: "🔄",
        audioText: `Importante. Esta es la mezcla uno de ${mixingRepetitions}. Deberás repetir todo este proceso ${mixingRepetitions - 1} veces más para cubrir toda el área de ${hectares} hectáreas.`,
      });
    }

    return steps;
  };

  const steps = generateSteps();

  const playAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      setIsPlayingAudio(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.volume = 1;
      
      utterance.onend = () => {
        setIsPlayingAudio(false);
      };
      
      speechSynthesis.speak(utterance);
    }
  };

  const handleStepComplete = () => {
    setStepCompleted(true);
  };

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      setStepCompleted(false);
    } else {
      onComplete();
    }
  };

  const currentStepData = steps[currentStep];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#F2F1F6' }}>
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center justify-between">
        <div className="flex items-center">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h1 className="text-xl font-semibold text-gray-800 ml-4">Instrucciones de Mezcla</h1>
        </div>
        <div className="text-sm text-gray-600">
          Paso {currentStep + 1} de {steps.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white px-4 pb-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="h-2 rounded-full transition-all duration-300"
            style={{ backgroundColor: '#4CBB40' }}
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full">
          {/* Step Content */}
          <div className="bg-white rounded-2xl p-8 shadow-lg text-center mb-8">
            <div className="text-6xl mb-6">{currentStepData.icon}</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              {currentStepData.title}
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {currentStepData.description}
            </p>

            {/* Audio Button */}
            <button
              onClick={() => playAudio(currentStepData.audioText)}
              disabled={isPlayingAudio}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-3 mb-6 ${
                isPlayingAudio
                  ? 'text-blue-800 cursor-not-allowed'
                  : 'text-white shadow-lg hover:scale-105 hover:opacity-90'
              }`}
              style={{ backgroundColor: isPlayingAudio ? '#e0f2fe' : '#126FA8' }}
            >
              {isPlayingAudio ? (
                <Volume2 className="w-6 h-6 animate-pulse" />
              ) : (
                <Play className="w-6 h-6" />
              )}
              <span>{isPlayingAudio ? 'Reproduciendo...' : 'Reproducir Audio'}</span>
            </button>

            {/* Step Complete Button */}
            <button
              onClick={handleStepComplete}
              disabled={stepCompleted}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-3 mb-4 ${
                stepCompleted
                  ? 'text-green-800 cursor-not-allowed'
                  : 'text-white shadow-lg hover:scale-105 hover:opacity-90'
              }`}
              style={{ backgroundColor: stepCompleted ? '#e8f5e8' : '#4CBB40' }}
            >
              <CheckCircle className="w-6 h-6" />
              <span>{stepCompleted ? 'Paso Completado' : 'Marcar Completo'}</span>
            </button>
          </div>

          {/* Next Step Button */}
          <button
            onClick={handleNextStep}
            disabled={!stepCompleted}
            className={`w-full py-4 px-8 rounded-2xl font-semibold text-xl transition-all duration-200 flex items-center justify-center space-x-3 ${
              stepCompleted
                ? 'text-white shadow-lg hover:scale-105 hover:opacity-90'
                : 'text-gray-500 cursor-not-allowed'
            }`}
            style={{ backgroundColor: stepCompleted ? '#4CBB40' : '#B2B4B8' }}
          >
            <span>
              {currentStep < steps.length - 1 ? 'Siguiente Paso' : 'Completar Mezcla'}
            </span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MixingInstructions;