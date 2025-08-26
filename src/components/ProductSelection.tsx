import React from 'react';
import { ChevronLeft, ArrowRight, Plus, Minus, Package, Droplets, Leaf, Shield } from 'lucide-react';
import { Product, Species, Variety, PhenologicalStage } from '../types';

interface ProductSelectionProps {
  hectares: number;
  selectedSpecies: Species | null;
  selectedVariety: Variety | null;
  selectedStage: PhenologicalStage | null;
  selectedProducts: Product[];
  onProductsChange: (products: Product[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const availableProducts: Omit<Product, 'amount'>[] = [
  {
    id: 'npk-fertilizer',
    name: 'Fertilizante NPK',
    type: 'fertilizer',
    icon: 'package',
    unit: 'kg',
    ratePerHectare: 25,
    compatibleWith: ['organic-matter', 'micronutrients'],
    incompatibleWith: ['calcium-sulfate'],
  },
  {
    id: 'organic-matter',
    name: 'Materia Orgánica',
    type: 'fertilizer',
    icon: 'leaf',
    unit: 'kg',
    ratePerHectare: 15,
    compatibleWith: ['npk-fertilizer', 'micronutrients'],
    incompatibleWith: [],
  },
  {
    id: 'herbicide',
    name: 'Glifosato',
    type: 'herbicide',
    icon: 'droplets',
    unit: 'L',
    ratePerHectare: 2,
    compatibleWith: [],
    incompatibleWith: ['npk-fertilizer', 'organic-matter'],
  },
  {
    id: 'fungicide',
    name: 'Fungicida de Cobre',
    type: 'fungicide',
    icon: 'shield',
    unit: 'L',
    ratePerHectare: 1.5,
    compatibleWith: ['micronutrients'],
    incompatibleWith: ['calcium-sulfate'],
  },
  {
    id: 'micronutrients',
    name: 'Micronutrientes',
    type: 'fertilizer',
    icon: 'package',
    unit: 'kg',
    ratePerHectare: 5,
    compatibleWith: ['npk-fertilizer', 'organic-matter', 'fungicide'],
    incompatibleWith: [],
  },
  {
    id: 'calcium-sulfate',
    name: 'Sulfato de Calcio',
    type: 'fertilizer',
    icon: 'package',
    unit: 'kg',
    ratePerHectare: 30,
    compatibleWith: [],
    incompatibleWith: ['npk-fertilizer', 'fungicide'],
  },
];

const ProductSelection: React.FC<ProductSelectionProps> = ({
  hectares,
  selectedSpecies,
  selectedVariety,
  selectedStage,
  selectedProducts,
  onProductsChange,
  onNext,
  onBack,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'package':
        return Package;
      case 'droplets':
        return Droplets;
      case 'leaf':
        return Leaf;
      case 'shield':
        return Shield;
      default:
        return Package;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'fertilizer':
        return 'bg-green-100 text-green-800';
      case 'herbicide':
        return 'bg-orange-100 text-orange-800';
      case 'fungicide':
        return 'bg-blue-100 text-blue-800';
      case 'pesticide':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const updateProductAmount = (productId: string, delta: number) => {
    const existingProduct = selectedProducts.find(p => p.id === productId);
    const baseProduct = availableProducts.find(p => p.id === productId);
    
    if (!baseProduct) return;

    if (existingProduct) {
      const newAmount = Math.max(0, existingProduct.amount + delta);
      if (newAmount === 0) {
        onProductsChange(selectedProducts.filter(p => p.id !== productId));
      } else {
        onProductsChange(
          selectedProducts.map(p =>
            p.id === productId ? { ...p, amount: newAmount } : p
          )
        );
      }
    } else if (delta > 0) {
      const calculatedAmount = baseProduct.ratePerHectare * hectares;
      onProductsChange([
        ...selectedProducts,
        { ...baseProduct, amount: calculatedAmount }
      ]);
    }
  };

  const getProductAmount = (productId: string) => {
    const product = selectedProducts.find(p => p.id === productId);
    return product ? product.amount : 0;
  };

  const getRecommendedProducts = () => {
    if (!selectedStage) return [];
    return selectedStage.recommendedProducts;
  };

  const isRecommended = (productId: string) => {
    return getRecommendedProducts().includes(productId);
  };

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
          <h1 className="text-xl font-semibold text-gray-800 ml-4">Seleccionar Productos</h1>
        </div>
        <div className="text-sm text-gray-600">
          {hectares} hectáreas
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Elige Tus Productos
            </h2>
            <p className="text-gray-600">
              Productos para {selectedVariety?.name} en {selectedStage?.name}
            </p>
          </div>

          {/* Recommended Products Notice */}
          {getRecommendedProducts().length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-4 mb-6">
              <h3 className="text-green-800 font-semibold mb-2">Productos Recomendados</h3>
              <p className="text-green-700 text-sm">
                Los productos marcados con ⭐ son especialmente recomendados para esta etapa fenológica.
              </p>
            </div>
          )}

          {/* Product Grid */}
          <div className="space-y-4 mb-8">
            {availableProducts.map((product) => {
              const IconComponent = getIcon(product.icon);
              const amount = getProductAmount(product.id);
              const recommendedAmount = product.ratePerHectare * hectares;

              return (
                <div
                  key={product.id}
                  className={`bg-white rounded-2xl p-6 shadow-lg ${
                    isRecommended(product.id) ? 'ring-2 ring-green-400' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gray-100 p-3 rounded-full">
                        <IconComponent className="w-6 h-6 text-gray-700" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 flex items-center space-x-2">
                          <span>{product.name}</span>
                          {isRecommended(product.id) && (
                            <span className="text-yellow-500">⭐</span>
                          )}
                        </h3>
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(product.type)}`}>
                          {product.type === 'fertilizer' ? 'fertilizante' : 
                           product.type === 'herbicide' ? 'herbicida' : 
                           product.type === 'fungicide' ? 'fungicida' : 
                           product.type === 'pesticide' ? 'pesticida' : product.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                      Recomendado: {recommendedAmount} {product.unit}
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => updateProductAmount(product.id, -Math.max(1, recommendedAmount * 0.1))}
                        disabled={amount === 0}
                        className={`p-2 rounded-full transition-colors ${
                          amount > 0
                            ? 'text-white hover:opacity-90'
                            : 'text-gray-400 cursor-not-allowed'
                        }`}
                        style={{ backgroundColor: amount > 0 ? '#B2B4B8' : '#e5e7eb' }}
                      >
                        <Minus className="w-4 h-4" />
                      </button>

                      <div className="text-center min-w-[80px]">
                        <div className="text-xl font-bold text-gray-800">
                          {amount.toFixed(1)}
                        </div>
                        <div className="text-sm text-gray-600">{product.unit}</div>
                      </div>

                      <button
                        onClick={() => updateProductAmount(product.id, Math.max(1, recommendedAmount * 0.1))}
                        className="text-white p-2 rounded-full transition-colors hover:opacity-90"
                        style={{ backgroundColor: '#4CBB40' }}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Continue Button */}
          <button
            onClick={onNext}
            disabled={selectedProducts.length === 0}
            className={`w-full py-4 px-8 rounded-2xl font-semibold text-xl transition-all duration-200 flex items-center justify-center space-x-3 ${
              selectedProducts.length > 0
                ? 'text-white shadow-lg hover:scale-105 hover:opacity-90'
                : 'text-gray-500 cursor-not-allowed'
            }`}
            style={{ backgroundColor: selectedProducts.length > 0 ? '#4CBB40' : '#B2B4B8' }}
          >
            <span>Listo para Mezclar</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductSelection;