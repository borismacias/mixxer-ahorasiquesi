import React, { useState } from 'react';
import { ChevronLeft, ArrowRight, Minus, Plus, Droplets } from 'lucide-react';

interface TankCapacityInputProps {
  tankCapacity: number;
  onTankCapacityChange: (capacity: number) => void;
  onNext: () => void;
  onBack: () => void;
}

const TankCapacityInput: React.FC<TankCapacityInputProps> = ({
  tankCapacity,
  onTankCapacityChange,
  onNext,
  onBack,
}) => {
  const [inputValue, setInputValue] = useState(tankCapacity.toString());

  const presetValues = [200, 500, 1000, 1500, 2000, 3000];

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue >= 0) {
      onTankCapacityChange(numValue);
    }
  };

  const adjustValue = (delta: number) => {
    const newValue = Math.max(0, tankCapacity + delta);
    onTankCapacityChange(newValue);
    setInputValue(newValue.toString());
  };

  const selectPreset = (value: number) => {
    onTankCapacityChange(value);
    setInputValue(value.toString());
  };

  const isValidCapacity = tankCapacity >= 100 && tankCapacity <= 10000;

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
        <h1 className="text-xl font-semibold text-gray-800 ml-4">Capacidad del Tanque</h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg" style={{ backgroundColor: '#126FA8' }}>
              <Droplets className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              ¿Cuál es la capacidad de tu tanque?
            </h2>
            <p className="text-gray-600">Ingresa la capacidad en litros de tu tanque de mezcla</p>
          </div>

          {/* Manual Input */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => adjustValue(-50)}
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
                  min="100"
                  max="10000"
                  step="50"
                />
                <p className="text-lg text-gray-600 mt-2">litros</p>
              </div>

              <button
                onClick={() => adjustValue(50)}
                className="text-white p-4 rounded-full shadow-lg transition-colors hover:opacity-90"
                style={{ backgroundColor: '#4CBB40' }}
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>

            {/* Validation Message */}
            {!isValidCapacity && tankCapacity > 0 && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm text-center">
                  La capacidad debe estar entre 100 y 10,000 litros
                </p>
              </div>
            )}
          </div>

          {/* Preset Buttons */}
          <div>
            <p className="text-gray-700 font-medium mb-4 text-center">Capacidades Comunes</p>
            <div className="grid grid-cols-3 gap-3">
              {presetValues.map((value) => (
                <button
                  key={value}
                  onClick={() => selectPreset(value)}
                  className={`py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 ${
                    tankCapacity === value
                      ? 'text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
                  }`}
                  style={tankCapacity === value ? { backgroundColor: '#126FA8' } : {}}
                >
                  {value} L
                </button>
              ))}
            </div>
          </div>

          {/* Continue Button */}
          <button
            onClick={onNext}
            disabled={!isValidCapacity}
            className={`w-full py-4 px-8 rounded-2xl font-semibold text-xl transition-all duration-200 flex items-center justify-center space-x-3 ${
              isValidCapacity
                ? 'text-white shadow-lg hover:scale-105 hover:opacity-90'
                : 'text-gray-500 cursor-not-allowed'
            }`}
            style={{ backgroundColor: isValidCapacity ? '#4CBB40' : '#B2B4B8' }}
          >
            <span>Seleccionar Área</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TankCapacityInput;