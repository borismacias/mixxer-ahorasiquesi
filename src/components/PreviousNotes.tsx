import React from 'react';
import { ChevronLeft, MapPin, Calendar, Package } from 'lucide-react';
import { MixNote } from '../types';

interface PreviousNotesProps {
  notes: MixNote[];
  onBack: () => void;
}

const PreviousNotes: React.FC<PreviousNotesProps> = ({ notes, onBack }) => {
  if (notes.length === 0) {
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
          <h1 className="text-xl font-semibold text-gray-800 ml-4">Notas Anteriores</h1>
        </div>

        {/* Empty State */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="text-center">
            <div className="bg-gray-200 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">No Notes Yet</h2>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Aún No Hay Notas</h2>
            <p className="text-gray-600 text-lg mb-8">
              Inicia tu primera mezcla para crear notas de aplicación
            </p>
            <button
              onClick={onBack}
              className="text-white text-lg font-semibold py-3 px-8 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 hover:opacity-90"
              style={{ backgroundColor: '#4CBB40' }}
            >
              Regresar
            </button>
          </div>
        </div>
      </div>
    );
  }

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
        <h1 className="text-xl font-semibold text-gray-800 ml-4">Notas Anteriores</h1>
      </div>

      {/* Content */}
      <div className="flex-1 p-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Historial de Aplicaciones
            </h2>
            <p className="text-gray-600">{notes.length} aplicaciones registradas</p>
          </div>

          {/* Notes List */}
          <div className="space-y-4">
            {notes.map((note) => (
              <div
                key={note.id}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="bg-green-100 p-2 rounded-full">
                      <MapPin className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {note.location}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{note.date}</span>
                        </div>
                        <span>{note.hectares} ha</span>
                        <span>{note.tankCapacity}L</span>
                        <span>{note.mixingRepetitions}x</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Crop Information */}
                {(note.species || note.variety || note.phenologicalStage) && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <h4 className="text-sm font-semibold text-blue-700 mb-1">Información del Cultivo:</h4>
                    <div className="text-sm text-blue-600 space-y-1">
                      {note.variety && note.species && (
                        <p>{note.variety} ({note.species})</p>
                      )}
                      {note.phenologicalStage && (
                        <p>Etapa: {note.phenologicalStage}</p>
                      )}
                    </div>
                  </div>
                )}

                {/* Products Used */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">
                    Productos Aplicados:
                  </h4>
                  <div className="space-y-2">
                    {note.products.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                      >
                        <span className="text-sm text-gray-800">{product.name}</span>
                        <span className="text-sm text-gray-600">
                          {product.amount.toFixed(1)} {product.unit} total
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Text Note */}
                {note.textNote && (
                  <div className="p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-700">{note.textNote}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreviousNotes;