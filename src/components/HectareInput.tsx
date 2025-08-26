import React, { useState } from 'react';
import { ChevronLeft, ArrowRight, Minus, Plus, Calculator } from 'lucide-react';

interface HectareInputProps {
  hectares: number;
  onHectaresChange: (hectares: number) => void;
  tankCapacity: number;
  mixingRepetitions: number;
  onNext: () => void;
  onBack: () => void;
}

const HectareInput: React.FC<HectareInputProps> = ({
  hectares,
  onHectaresChange,
  tankCapacity,
  mixingRepetitions,
  onNext,
  onBack,
}) => {
  const [inputValue, setInputValue] = useState(hectares.toString());

  const presetValues = [1, 2, 5, 10, 20, 50];

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0) {
      onHectaresChange(numValue);
    }
  };

  const adjustValue = (delta: number) => {
    const newValue = Math.max(0, hectares + delta);
    onHectaresChange(newValue);
    setInputValue(newValue.toString());
  };

  const selectPreset = (value: number) => {
    onHectaresChange(value);
    setInputValue(value.toString());
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#F2F1F6' }}>
      {/* Header */}
      <div className="bg-white shadow-sm p-4 flex items-center">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <h1 className="text-xl font-semibold text-gray-800 ml-4">Área a Fertilizar</h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              ¿Cuántas hectáreas?
            </h2>
            <p className="text-gray-600">Ingresa el área que quieres fertilizar</p>
          </div>

          {/* Manual Input */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => adjustValue(-0.5)}
                className="text-white p-4 rounded-full shadow-lg transition-colors hover:opacity-90"
                style={{ backgroundColor: '#B2B4B8' }}
              >
                <Minus className="w-6 h-6" />
              </button>

              <div className="flex-1 text-center">
                <input
                  type="number"
                  value={inputValue}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className="w-full text-4xl font-bold text-center border-none outline-none bg-transparent"
                  placeholder="0"
                  min="0"
                  step="0.1"
                />
                <p className="text-lg text-gray-600 mt-2">hectáreas</p>
              </div>

              <button
                onClick={() => adjustValue(0.5)}
                className="text-white p-4 rounded-full shadow-lg transition-colors hover:opacity-90"
                style={{ backgroundColor: '#4CBB40' }}
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Preset Buttons */}
          <div>
            <p className="text-gray-700 font-medium mb-4 text-center">Selección Rápida</p>
            <div className="grid grid-cols-3 gap-3">
              {presetValues.map((value) => (
                <button
                  key={value}
                  onClick={() => selectPreset(value)}
                  className={`py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 ${
                    hectares === value
                      ? 'text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
                  }`}
                  style={hectares === value ? { backgroundColor: '#4CBB40' } : {}}
                >
                  {value} ha
                </button>
              ))}
            </div>
          </div>

          {/* Mixing Repetitions Display */}
          {hectares > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-3">
                <Calculator className="w-6 h-6 text-blue-600" />
                <h3 className="text-lg font-semibold text-blue-800">Cálculo Automático</h3>
              </div>
              <div className="space-y-2 text-blue-700">
                <p className="flex justify-between">
                  <span>Capacidad del tanque:</span>
                  <span className="font-medium">{tankCapacity} L</span>
                </p>
                <p className="flex justify-between">
                  <span>Área a fertilizar:</span>
                  <span className="font-medium">{hectares} ha</span>
                </p>
                <div className="border-t border-blue-300 pt-2 mt-3">
                  <p className="flex justify-between text-lg font-bold">
                    <span>Repeticiones necesarias:</span>
                    <span className="text-blue-800">{mixingRepetitions} veces</span>
                  </p>
                </div>
              </div>
              <div className="mt-4 p-3 bg-blue-100 rounded-lg">
                <p className="text-sm text-blue-800">
                  Con un tanque de {tankCapacity} L y {hectares} ha, necesitarás preparar la mezcla {mixingRepetitions} veces.
                </p>
              </div>
            </div>
          )}

          {/* Continue Button */}
          <button
            onClick={onNext}
            disabled={hectares <= 0}
            className={`w-full py-4 px-8 rounded-2xl font-semibold text-xl transition-all duration-200 flex items-center justify-center space-x-3 ${
              hectares > 0
                ? 'text-white shadow-lg hover:scale-105 hover:opacity-90'
                : 'text-gray-500 cursor-not-allowed'
            }`}
            style={{ backgroundColor: hectares > 0 ? '#4CBB40' : '#B2B4B8' }}
          >
            <span>Seleccionar Especie</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default HectareInput;