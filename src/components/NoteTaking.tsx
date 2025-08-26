import React, { useState } from 'react';
import { ChevronLeft, Save, Mic, Square, MapPin } from 'lucide-react';
import { Product, MixNote } from '../types';

interface NoteTakingProps {
  products: Product[];
  hectares: number;
  tankCapacity: number;
  mixingRepetitions: number;
  species?: string;
  variety?: string;
  phenologicalStage?: string;
  onSave: (note: MixNote) => void;
  onBack: () => void;
}

const NoteTaking: React.FC<NoteTakingProps> = ({
  products,
  hectares,
  tankCapacity,
  mixingRepetitions,
  species,
  variety,
  phenologicalStage,
  onSave,
  onBack,
}) => {
  const [textNote, setTextNote] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [audioNote, setAudioNote] = useState<string>('');

  const handleVoiceRecording = () => {
    if (!isRecording) {
      // Start recording
      if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
        const recognition = new SpeechRecognition();
        
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
          setIsRecording(true);
        };

        recognition.onresult = (event: any) => {
          let finalTranscript = '';
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            }
          }
          if (finalTranscript) {
            setTextNote(prev => prev + ' ' + finalTranscript);
          }
        };

        recognition.onerror = () => {
          setIsRecording(false);
        };

        recognition.onend = () => {
          setIsRecording(false);
        };

        recognition.start();
      } else {
        alert('Speech recognition is not supported in your browser');
      }
    } else {
      // Stop recording
      setIsRecording(false);
      if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
      }
    }
  };

  const handleSave = () => {
    const note: MixNote = {
      id: Date.now().toString(),
      date: new Date().toLocaleDateString(),
      location: textNote.trim() || 'No location specified',
      hectares,
      tankCapacity,
      mixingRepetitions,
      species,
      variety,
      phenologicalStage,
      products,
      audioNote,
      textNote: textNote.trim(),
    };

    onSave(note);
  };

  const commonLocations = [
    'Campo Norte',
    'Campo Sur',
    'Pastizal Este',
    'Parcela Oeste',
    'Campo Principal',
    'Fondo 40',
    'Sección Frontal',
    'Campo Bajo',
  ];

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
        <h1 className="text-xl font-semibold text-gray-800 ml-4">Notas de Aplicación</h1>
      </div>

      {/* Content */}
      <div className="flex-1 p-6">
        <div className="max-w-md mx-auto space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Registrar Detalles de Aplicación
            </h2>
            <p className="text-gray-600">¿Dónde se aplicó esta mezcla?</p>
          </div>

          {/* Mix Summary */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              Resumen de Mezcla
            </h3>
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Área:</span>
                <span className="font-medium">{hectares} hectáreas</span>
              </div>
              <div className="flex justify-between">
                <span>Tanque:</span>
                <span className="font-medium">{tankCapacity} L</span>
              </div>
              <div className="flex justify-between">
                <span>Repeticiones:</span>
                <span className="font-medium">{mixingRepetitions} veces</span>
              </div>
              {species && (
                <div className="flex justify-between">
                  <span>Cultivo:</span>
                  <span className="font-medium">{variety} ({species})</span>
                </div>
              )}
              {phenologicalStage && (
                <div className="flex justify-between">
                  <span>Etapa:</span>
                  <span className="font-medium">{phenologicalStage}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Productos:</span>
                <span className="font-medium">{products.length} artículos</span>
              </div>
              <div className="flex justify-between">
                <span>Fecha:</span>
                <span className="font-medium">{new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>

          {/* Quick Location Buttons */}
          <div>
            <p className="text-gray-700 font-medium mb-3">Ubicaciones Rápidas</p>
            <div className="grid grid-cols-2 gap-2">
              {commonLocations.map((location) => (
                <button
                  key={location}
                  onClick={() => setTextNote(location)}
                  className={`py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 ${
                    textNote === location
                      ? 'text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 shadow-md hover:shadow-lg'
                  }`}
                  style={textNote === location ? { backgroundColor: '#4CBB40' } : {}}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>

          {/* Text Input */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <label className="block text-lg font-semibold text-gray-800 mb-4">
              Detalles de Ubicación
            </label>
            <textarea
              value={textNote}
              onChange={(e) => setTextNote(e.target.value)}
              placeholder="Ingresa nombre del campo, número de parcela o descripción..."
              className="w-full h-32 p-4 border border-gray-300 rounded-xl text-lg resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Voice Recording */}
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <label className="block text-lg font-semibold text-gray-800 mb-4">
              Grabación de Voz
            </label>
            <button
              onClick={handleVoiceRecording}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 flex items-center justify-center space-x-3 ${
                isRecording
                  ? 'text-white animate-pulse'
                  : 'text-white shadow-lg hover:scale-105 hover:opacity-90'
              }`}
              style={{ backgroundColor: isRecording ? '#B2B4B8' : '#126FA8' }}
            >
              {isRecording ? (
                <>
                  <Square className="w-6 h-6" />
                  <span>Detener Grabación</span>
                </>
              ) : (
                <>
                  <Mic className="w-6 h-6" />
                  <span>Iniciar Nota de Voz</span>
                </>
              )}
            </button>
            {isRecording && (
              <p className="text-sm text-gray-600 text-center mt-2">
                Habla claramente... Tu voz se convertirá a texto
              </p>
            )}
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={!textNote.trim()}
            className={`w-full py-4 px-8 rounded-2xl font-semibold text-xl transition-all duration-200 flex items-center justify-center space-x-3 ${
              textNote.trim()
                ? 'text-white shadow-lg hover:scale-105 hover:opacity-90'
                : 'text-gray-500 cursor-not-allowed'
            }`}
            style={{ backgroundColor: textNote.trim() ? '#4CBB40' : '#B2B4B8' }}
          >
            <Save className="w-6 h-6" />
            <span>Guardar Aplicación</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteTaking;