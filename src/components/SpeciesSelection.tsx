import React from 'react';
import { ChevronLeft, ArrowRight, Apple, Grape, TreePine, Leaf } from 'lucide-react';
import { Species, Variety, PhenologicalStage } from '../types';

interface SpeciesSelectionProps {
  selectedSpecies: Species | null;
  selectedVariety: Variety | null;
  selectedStage: PhenologicalStage | null;
  onSpeciesChange: (species: Species | null) => void;
  onVarietyChange: (variety: Variety | null) => void;
  onStageChange: (stage: PhenologicalStage | null) => void;
  onNext: () => void;
  onBack: () => void;
}

const fruitSpecies: Species[] = [
  {
    id: 'almendro',
    name: 'Almendro',
    varieties: [
      {
        id: 'almendro-var',
        name: 'Almendro',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'dormancy', name: 'Dormancia', recommendedProducts: ['organic-matter'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'arandano',
    name: 'Arándano',
    varieties: [
      {
        id: 'arandano-var',
        name: 'Arándano',
        recommendedProducts: ['organic-matter', 'micronutrients'],
        phenologicalStages: [
          { id: 'vegetative', name: 'Crecimiento Vegetativo', recommendedProducts: ['npk-fertilizer'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'avellano',
    name: 'Avellano Europeo',
    varieties: [
      {
        id: 'avellano-var',
        name: 'Avellano Europeo',
        recommendedProducts: ['npk-fertilizer', 'organic-matter'],
        phenologicalStages: [
          { id: 'dormancy', name: 'Dormancia', recommendedProducts: ['organic-matter'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'cerezo',
    name: 'Cerezo',
    varieties: [
      {
        id: 'cerezo-var',
        name: 'Cerezo',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'dormancy', name: 'Dormancia', recommendedProducts: ['organic-matter'] },
          { id: 'bud-break', name: 'Brotación', recommendedProducts: ['npk-fertilizer'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'ciruelo',
    name: 'Ciruelo',
    varieties: [
      {
        id: 'ciruelo-var',
        name: 'Ciruelo',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'dormancy', name: 'Dormancia', recommendedProducts: ['organic-matter'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'frambueso',
    name: 'Frambueso',
    varieties: [
      {
        id: 'frambueso-var',
        name: 'Frambueso',
        recommendedProducts: ['organic-matter', 'micronutrients'],
        phenologicalStages: [
          { id: 'vegetative', name: 'Crecimiento Vegetativo', recommendedProducts: ['npk-fertilizer'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'kiwi',
    name: 'Kiwi',
    varieties: [
      {
        id: 'kiwi-var',
        name: 'Kiwi',
        recommendedProducts: ['npk-fertilizer', 'organic-matter'],
        phenologicalStages: [
          { id: 'vegetative', name: 'Crecimiento Vegetativo', recommendedProducts: ['npk-fertilizer'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'limonero',
    name: 'Limonero',
    varieties: [
      {
        id: 'limonero-var',
        name: 'Limonero',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'flowering', name: 'Floración', recommendedProducts: ['npk-fertilizer', 'micronutrients'] },
          { id: 'fruit-set', name: 'Cuajado', recommendedProducts: ['calcium-sulfate'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'mandarino',
    name: 'Mandarino',
    varieties: [
      {
        id: 'mandarino-var',
        name: 'Mandarino',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'flowering', name: 'Floración', recommendedProducts: ['npk-fertilizer', 'micronutrients'] },
          { id: 'fruit-set', name: 'Cuajado', recommendedProducts: ['calcium-sulfate', 'micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'manzano',
    name: 'Manzano',
    varieties: [
      {
        id: 'manzano-var',
        name: 'Manzano',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'dormancy', name: 'Dormancia', recommendedProducts: ['organic-matter'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'naranjo',
    name: 'Naranjo',
    varieties: [
      {
        id: 'naranjo-var',
        name: 'Naranjo',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'flowering', name: 'Floración', recommendedProducts: ['npk-fertilizer', 'micronutrients'] },
          { id: 'fruit-set', name: 'Cuajado', recommendedProducts: ['calcium-sulfate', 'micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'nogal',
    name: 'Nogal',
    varieties: [
      {
        id: 'nogal-var',
        name: 'Nogal',
        recommendedProducts: ['npk-fertilizer', 'organic-matter'],
        phenologicalStages: [
          { id: 'dormancy', name: 'Dormancia', recommendedProducts: ['organic-matter'] },
          { id: 'bud-break', name: 'Brotación', recommendedProducts: ['npk-fertilizer'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'olivo',
    name: 'Olivo',
    varieties: [
      {
        id: 'olivo-var',
        name: 'Olivo',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'vegetative', name: 'Crecimiento Vegetativo', recommendedProducts: ['npk-fertilizer'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'palto',
    name: 'Palto',
    varieties: [
      {
        id: 'palto-var',
        name: 'Palto',
        recommendedProducts: ['npk-fertilizer', 'organic-matter'],
        phenologicalStages: [
          { id: 'vegetative', name: 'Crecimiento Vegetativo', recommendedProducts: ['npk-fertilizer'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'peral',
    name: 'Peral',
    varieties: [
      {
        id: 'peral-var',
        name: 'Peral',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'dormancy', name: 'Dormancia', recommendedProducts: ['organic-matter'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'fruit-development', name: 'Desarrollo del Fruto', recommendedProducts: ['npk-fertilizer'] },
        ],
      },
    ],
  },
  {
    id: 'vid-mesa',
    name: 'Vid de Mesa',
    varieties: [
      {
        id: 'vid-mesa-var',
        name: 'Vid de Mesa',
        recommendedProducts: ['npk-fertilizer', 'micronutrients'],
        phenologicalStages: [
          { id: 'bud-break', name: 'Brotación', recommendedProducts: ['npk-fertilizer'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'veraison', name: 'Envero', recommendedProducts: ['calcium-sulfate'] },
          { id: 'harvest', name: 'Cosecha', recommendedProducts: ['organic-matter'] },
        ],
      },
    ],
  },
  {
    id: 'vid-vino',
    name: 'Vid de Vino',
    varieties: [
      {
        id: 'vid-vino-var',
        name: 'Vid de Vino',
        recommendedProducts: ['organic-matter', 'micronutrients'],
        phenologicalStages: [
          { id: 'bud-break', name: 'Brotación', recommendedProducts: ['npk-fertilizer'] },
          { id: 'flowering', name: 'Floración', recommendedProducts: ['micronutrients'] },
          { id: 'veraison', name: 'Envero', recommendedProducts: ['calcium-sulfate'] },
        ],
      },
    ],
  },
];

const SpeciesSelection: React.FC<SpeciesSelectionProps> = ({
  selectedSpecies,
  selectedVariety,
  selectedStage,
  onSpeciesChange,
  onVarietyChange,
  onStageChange,
  onNext,
  onBack,
}) => {
  const getSpeciesIcon = (speciesId: string) => {
    switch (speciesId) {
      case 'limonero':
      case 'mandarino':
      case 'naranjo':
        return Apple;
      case 'cerezo':
      case 'ciruelo':
      case 'manzano':
      case 'peral':
        return TreePine;
      case 'vid-mesa':
      case 'vid-vino':
        return Grape;
      default:
        return Leaf;
    }
  };

  const handleSpeciesSelect = (species: Species) => {
    onSpeciesChange(species);
    // Auto-select the single variety since each species has only one
    onVarietyChange(species.varieties[0]);
    onStageChange(null);
  };

  const handleVarietySelect = (variety: Variety) => {
    onVarietyChange(variety);
    onStageChange(null);
  };

  const isComplete = selectedSpecies && selectedVariety && selectedStage;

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
        <h1 className="text-xl font-semibold text-gray-800 ml-4">Seleccionar Cultivo</h1>
      </div>

      {/* Content */}
      <div className="flex-1 p-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              ¿Qué cultivo vas a fertilizar?
            </h2>
            <p className="text-gray-600">Selecciona el cultivo y etapa fenológica</p>
          </div>

          {/* Fruit Species Selection */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">1. Selecciona el Cultivo</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {fruitSpecies.map((species) => {
                const IconComponent = getSpeciesIcon(species.id);
                return (
                  <button
                    key={species.id}
                    onClick={() => handleSpeciesSelect(species)}
                    className={`p-4 rounded-xl font-medium text-left transition-all duration-200 flex items-center space-x-3 ${
                      selectedSpecies?.id === species.id
                        ? 'text-white shadow-lg scale-105'
                        : 'bg-gray-50 text-gray-700 hover:shadow-md'
                    }`}
                    style={selectedSpecies?.id === species.id ? { backgroundColor: '#4CBB40' } : {}}
                  >
                    <IconComponent className="w-6 h-6" />
                    <span>{species.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Phenological Stage Selection */}
          {selectedVariety && (
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">2. Selecciona la Etapa Fenológica</h3>
              <div className="grid grid-cols-1 gap-3">
                {selectedVariety.phenologicalStages.map((stage) => (
                  <button
                    key={stage.id}
                    onClick={() => onStageChange(stage)}
                    className={`p-4 rounded-xl font-medium text-left transition-all duration-200 ${
                      selectedStage?.id === stage.id
                        ? 'text-white shadow-lg scale-105'
                        : 'bg-gray-50 text-gray-700 hover:shadow-md'
                    }`}
                    style={selectedStage?.id === stage.id ? { backgroundColor: '#126FA8' } : {}}
                  >
                    {stage.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Continue Button */}
          <button
            onClick={onNext}
            disabled={!isComplete}
            className={`w-full py-4 px-8 rounded-2xl font-semibold text-xl transition-all duration-200 flex items-center justify-center space-x-3 ${
              isComplete
                ? 'text-white shadow-lg hover:scale-105 hover:opacity-90'
                : 'text-gray-500 cursor-not-allowed'
            }`}
            style={{ backgroundColor: isComplete ? '#4CBB40' : '#B2B4B8' }}
          >
            <span>Seleccionar Productos</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SpeciesSelection;