import React from 'react';
import { ChevronLeft, AlertTriangle, CheckCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { Product } from '../types';

interface CompatibilityCheckProps {
  products: Product[];
  onReview: () => void;
  onProceed: () => void;
  onBack: () => void;
}

const CompatibilityCheck: React.FC<CompatibilityCheckProps> = ({
  products,
  onReview,
  onProceed,
  onBack,
}) => {
  const checkCompatibility = () => {
    const incompatiblePairs: Array<{ product1: string; product2: string }> = [];

    for (let i = 0; i < products.length; i++) {
      for (let j = i + 1; j < products.length; j++) {
        const product1 = products[i];
        const product2 = products[j];

        if (
          product1.incompatibleWith.includes(product2.id) ||
          product2.incompatibleWith.includes(product1.id)
        ) {
          incompatiblePairs.push({
            product1: product1.name,
            product2: product2.name,
          });
        }
      }
    }

    return incompatiblePairs;
  };

  const incompatiblePairs = checkCompatibility();
  const isCompatible = incompatiblePairs.length === 0;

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
        <h1 className="text-xl font-semibold text-gray-800 ml-4">Verificación de Compatibilidad</h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="max-w-md w-full space-y-8">
          {/* Status Icon */}
          <div className="text-center">
            {isCompatible ? (
              <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg" style={{ backgroundColor: '#4CBB40' }}>
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
            ) : (
              <div className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg" style={{ backgroundColor: '#B2B4B8' }}>
                <AlertTriangle className="w-12 h-12 text-white" />
              </div>
            )}

            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              {isCompatible ? '¡Todos Compatibles!' : '¡Advertencia!'}
            </h2>
          </div>

          {/* Results */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            {isCompatible ? (
              <div className="text-center">
                <p className="text-lg text-gray-700 mb-6">
                  Todos los productos seleccionados son compatibles y se pueden mezclar de forma segura.
                </p>
                <div className="space-y-2">
                  {products.map((product) => (
                    <div
                      key={product.id}
                      className="flex items-center justify-between p-3 bg-green-50 rounded-lg"
                    >
                      <span className="font-medium text-gray-800">{product.name}</span>
                      <span className="text-green-600 text-sm">
                        {product.amount.toFixed(1)} {product.unit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <p className="text-lg text-gray-700 mb-6">
                  Algunos productos no son compatibles entre sí:
                </p>
                <div className="space-y-3 mb-6">
                  {incompatiblePairs.map((pair, index) => (
                    <div
                      key={index}
                      className="p-4 bg-red-50 border border-red-200 rounded-lg"
                    >
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                        <span className="text-red-800 font-medium">
                          {pair.product1} + {pair.product2}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-gray-600">
                  Por favor revisa tu selección de productos para evitar problemas potenciales.
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-4">
            {isCompatible ? (
              <button
                onClick={onProceed}
                className="w-full text-white text-xl font-semibold py-4 px-8 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-3 hover:opacity-90"
                style={{ backgroundColor: '#4CBB40' }}
              >
                <span>Comenzar Mezcla</span>
                <ArrowRight className="w-6 h-6" />
              </button>
            ) : (
              <>
                <button
                  onClick={onReview}
                  className="w-full text-white text-xl font-semibold py-4 px-8 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-3 hover:opacity-90"
                  style={{ backgroundColor: '#126FA8' }}
                >
                  <RotateCcw className="w-6 h-6" />
                  <span>Revisar Productos</span>
                </button>
                <button
                  onClick={onProceed}
                  className="w-full text-white text-xl font-semibold py-4 px-8 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-3 hover:opacity-90"
                  style={{ backgroundColor: '#B2B4B8' }}
                >
                  <AlertTriangle className="w-6 h-6" />
                  <span>Continuar de Todos Modos</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompatibilityCheck;