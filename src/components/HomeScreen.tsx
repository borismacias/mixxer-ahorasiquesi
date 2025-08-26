import React from 'react';
import { Plus, FileText, Leaf } from 'lucide-react';
import { Screen } from '../App';

interface HomeScreenProps {
  onNavigate: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6" style={{ background: '#F2F1F6' }}>
      <div className="max-w-md w-full space-y-8">
        {/* Logo/Header */}
        <div className="text-center mb-12">
          <div className="bg-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <Leaf className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">MIXXER</h1>
          <p className="text-lg" style={{ color: '#0F6AA1' }}>Tu asistente de mezclas agrícolas</p>
        </div>

        {/* Main Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={() => onNavigate('tank-capacity')}
            className="w-full text-white text-xl font-semibold py-6 px-8 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-4 hover:opacity-90"
            style={{ backgroundColor: '#4CBB40' }}
          >
            <Plus className="w-8 h-8" />
            <span>Iniciar Nueva Mezcla</span>
          </button>

          <button
            onClick={() => onNavigate('previous-notes')}
            className="w-full text-white text-xl font-semibold py-6 px-8 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-4 hover:opacity-90"
            style={{ backgroundColor: '#126FA8' }}
          >
            <FileText className="w-8 h-8" />
            <span>Notas Anteriores</span>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-600 text-sm mt-12">
          <p style={{ color: '#0F6AA1', textAlign: 'center', fontSize: '12px', fontWeight: '300' }}>
            Mezcladora profesional para resultados óptimos en sistemas de fertirriego.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;