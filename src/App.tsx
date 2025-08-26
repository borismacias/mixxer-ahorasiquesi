import React, { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import TankCapacityInput from './components/TankCapacityInput';
import HectareInput from './components/HectareInput';
import SpeciesSelection from './components/SpeciesSelection';
import ProductSelection from './components/ProductSelection';
import CompatibilityCheck from './components/CompatibilityCheck';
import MixingInstructions from './components/MixingInstructions';
import NoteTaking from './components/NoteTaking';
import PreviousNotes from './components/PreviousNotes';
import { Product, MixNote, Species, Variety, PhenologicalStage } from './types';

export type Screen = 'home' | 'tank-capacity' | 'hectares' | 'species' | 'products' | 'compatibility' | 'mixing' | 'notes' | 'previous-notes';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [tankCapacity, setTankCapacity] = useState<number>(0);
  const [hectares, setHectares] = useState<number>(0);
  const [selectedSpecies, setSelectedSpecies] = useState<Species | null>(null);
  const [selectedVariety, setSelectedVariety] = useState<Variety | null>(null);
  const [selectedStage, setSelectedStage] = useState<PhenologicalStage | null>(null);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [savedNotes, setSavedNotes] = useState<MixNote[]>([]);

  const resetMix = () => {
    setTankCapacity(0);
    setHectares(0);
    setSelectedSpecies(null);
    setSelectedVariety(null);
    setSelectedStage(null);
    setSelectedProducts([]);
    setCurrentScreen('home');
  };

  const calculateMixingRepetitions = () => {
    if (tankCapacity === 0 || hectares === 0) return 0;
    // Assuming 100L per hectare as base calculation
    const totalVolumeNeeded = hectares * 100;
    return Math.ceil(totalVolumeNeeded / tankCapacity);
  };

  const saveNote = (note: MixNote) => {
    setSavedNotes([note, ...savedNotes]);
    resetMix();
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <HomeScreen onNavigate={setCurrentScreen} />
        );
      case 'tank-capacity':
        return (
          <TankCapacityInput
            tankCapacity={tankCapacity}
            onTankCapacityChange={setTankCapacity}
            onNext={() => setCurrentScreen('hectares')}
            onBack={() => setCurrentScreen('home')}
          />
        );
      case 'hectares':
        return (
          <HectareInput
            hectares={hectares}
            onHectaresChange={setHectares}
            tankCapacity={tankCapacity}
            mixingRepetitions={calculateMixingRepetitions()}
            onNext={() => setCurrentScreen('species')}
            onBack={() => setCurrentScreen('tank-capacity')}
          />
        );
      case 'species':
        return (
          <SpeciesSelection
            selectedSpecies={selectedSpecies}
            selectedVariety={selectedVariety}
            selectedStage={selectedStage}
            onSpeciesChange={setSelectedSpecies}
            onVarietyChange={setSelectedVariety}
            onStageChange={setSelectedStage}
            onNext={() => setCurrentScreen('products')}
            onBack={() => setCurrentScreen('hectares')}
          />
        );
      case 'products':
        return (
          <ProductSelection
            hectares={hectares}
            selectedSpecies={selectedSpecies}
            selectedVariety={selectedVariety}
            selectedStage={selectedStage}
            selectedProducts={selectedProducts}
            onProductsChange={setSelectedProducts}
            onNext={() => setCurrentScreen('compatibility')}
            onBack={() => setCurrentScreen('species')}
          />
        );
      case 'compatibility':
        return (
          <CompatibilityCheck
            products={selectedProducts}
            onReview={() => setCurrentScreen('products')}
            onProceed={() => setCurrentScreen('mixing')}
            onBack={() => setCurrentScreen('products')}
          />
        );
      case 'mixing':
        return (
          <MixingInstructions
            products={selectedProducts}
            hectares={hectares}
            tankCapacity={tankCapacity}
            mixingRepetitions={calculateMixingRepetitions()}
            onComplete={() => setCurrentScreen('notes')}
            onBack={() => setCurrentScreen('compatibility')}
          />
        );
      case 'notes':
        return (
          <NoteTaking
            products={selectedProducts}
            hectares={hectares}
            tankCapacity={tankCapacity}
            mixingRepetitions={calculateMixingRepetitions()}
            species={selectedSpecies?.name}
            variety={selectedVariety?.name}
            phenologicalStage={selectedStage?.name}
            onSave={saveNote}
            onBack={() => setCurrentScreen('mixing')}
          />
        );
      case 'previous-notes':
        return (
          <PreviousNotes
            notes={savedNotes}
            onBack={() => setCurrentScreen('home')}
          />
        );
      default:
        return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: '#F2F1F6' }}>
      {renderScreen()}
    </div>
  );
}

export default App;