import React, { useState, useRef } from 'react';
import { RPPInput, RPPResponse } from './types';
import { generateRPP } from './services/geminiService';
import InputForm from './components/InputForm';
import RPPDisplay from './components/RPPDisplay';
import { BookOpen, Sparkles, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [inputData, setInputData] = useState<RPPInput | null>(null);
  const [generatedRPP, setGeneratedRPP] = useState<RPPResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (data: RPPInput) => {
    setInputData(data);
    setIsLoading(true);
    setError(null);
    setGeneratedRPP(null);

    try {
      const result = await generateRPP(data);
      setGeneratedRPP(result);
    } catch (err: any) {
      console.error(err);
      // Display the actual error message (e.g., about missing API key)
      setError(err instanceof Error ? err.message : 'Gagal menghasilkan RPP. Pastikan koneksi aman dan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setGeneratedRPP(null);
    setError(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header - Hidden on Print */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 no-print">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-700">
            <BookOpen className="w-6 h-6" />
            <h1 className="font-bold text-xl tracking-tight">RPP Generator <span className="text-slate-500 font-normal text-sm ml-1">Kurikulum Merdeka</span></h1>
          </div>
          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
            Powered by Gemini
          </div>
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Input Section - Hidden if RPP is generated (or use a edit mode, simplified here) */}
          {!generatedRPP && (
            <div className="animate-fade-in no-print">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-slate-900 mb-3">Buat RPP dalam Hitungan Detik</h2>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  Isi formulir di bawah ini untuk menghasilkan Rencana Pelaksanaan Pembelajaran (RPP) 
                  yang sesuai dengan standar Kurikulum Merdeka dan format PDF resmi.
                </p>
              </div>
              
              <InputForm onSubmit={handleGenerate} isLoading={isLoading} />
              
              {isLoading && (
                <div className="mt-8 text-center space-y-4 animate-pulse">
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full font-medium">
                    <Sparkles className="w-5 h-5 animate-spin" />
                    Sedang menyusun RPP dengan Kecerdasan Buatan...
                  </div>
                  <p className="text-slate-400 text-sm">Mohon tunggu, proses ini membutuhkan waktu 10-20 detik.</p>
                </div>
              )}

              {error && (
                <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3 text-red-700">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold">Terjadi Kesalahan</h3>
                    <p className="text-sm mt-1 break-words">{error}</p>
                    <button 
                      onClick={() => handleGenerate(inputData!)}
                      className="mt-2 text-sm font-medium underline hover:text-red-800"
                    >
                      Coba Lagi
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Result Display */}
          {generatedRPP && (
            <div className="animate-fade-in-up">
              <div className="mb-6 flex justify-between items-center no-print">
                <button 
                  onClick={handleReset}
                  className="text-slate-600 hover:text-slate-900 font-medium text-sm flex items-center gap-1"
                >
                  &larr; Buat RPP Baru
                </button>
                <div className="flex gap-3">
                  <button 
                    onClick={() => window.print()}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium shadow-sm transition-colors flex items-center gap-2"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                    </svg>
                    Cetak / Simpan PDF
                  </button>
                </div>
              </div>
              
              <RPPDisplay data={generatedRPP} />
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-6 mt-auto no-print">
        <div className="max-w-5xl mx-auto px-4 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} RPP Generator. Dibuat sesuai format standar Kurikulum Merdeka.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;