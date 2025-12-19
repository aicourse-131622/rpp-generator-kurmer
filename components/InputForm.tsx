import React, { useState } from 'react';
import { RPPInput } from '../types';
import { Loader2, Wand2 } from 'lucide-react';
import { generateTujuanPembelajaran } from '../services/geminiService';

interface InputFormProps {
  onSubmit: (data: RPPInput) => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState<RPPInput>({
    namaSekolah: '',
    mataPelajaran: '',
    kelasSemester: '',
    alokasiWaktu: '2 JP @ 45 Menit',
    jumlahPertemuan: 1,
    topik: '',
    modelPembelajaran: 'Problem Based Learning (PBL)',
    pendekatan: 'Saintifik',
    capaianPembelajaran: '',
    tujuanPembelajaran: '',
  });

  const [isGeneratingTP, setIsGeneratingTP] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'jumlahPertemuan' ? parseInt(value) || 1 : value,
    });
  };

  const handleGenerateTP = async () => {
    if (!formData.capaianPembelajaran) {
      alert("Mohon isi Capaian Pembelajaran (CP) terlebih dahulu untuk meng-generate Tujuan Pembelajaran.");
      return;
    }

    setIsGeneratingTP(true);
    try {
      const result = await generateTujuanPembelajaran(
        formData.capaianPembelajaran,
        formData.mataPelajaran || 'Umum',
        formData.topik || 'Umum',
        formData.kelasSemester || 'Umum'
      );
      setFormData(prev => ({ ...prev, tujuanPembelajaran: result }));
    } catch (error) {
      console.error("Failed to generate TP", error);
      alert("Gagal menghasilkan Tujuan Pembelajaran. Coba lagi.");
    } finally {
      setIsGeneratingTP(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Nama Sekolah</label>
            <input
              required
              name="namaSekolah"
              value={formData.namaSekolah}
              onChange={handleChange}
              placeholder="Contoh: SMA Negeri 1 Jakarta"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Mata Pelajaran</label>
            <input
              required
              name="mataPelajaran"
              value={formData.mataPelajaran}
              onChange={handleChange}
              placeholder="Contoh: Biologi"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Kelas / Semester</label>
            <input
              required
              name="kelasSemester"
              value={formData.kelasSemester}
              onChange={handleChange}
              placeholder="Contoh: X / Ganjil"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Alokasi Waktu</label>
              <input
                required
                name="alokasiWaktu"
                value={formData.alokasiWaktu}
                onChange={handleChange}
                placeholder="Cth: 8 JP"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Jml Pertemuan</label>
              <input
                required
                type="number"
                min="1"
                max="20"
                name="jumlahPertemuan"
                value={formData.jumlahPertemuan}
                onChange={handleChange}
                placeholder="2"
                className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 space-y-2">
            <label className="text-sm font-semibold text-slate-700">Topik Pembelajaran</label>
            <input
              required
              name="topik"
              value={formData.topik}
              onChange={handleChange}
              placeholder="Contoh: Perubahan Lingkungan dan Dampaknya"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>

          <div className="col-span-1 md:col-span-2 space-y-2">
            <label className="text-sm font-semibold text-slate-700">Capaian Pembelajaran (CP)</label>
            <textarea
              required
              name="capaianPembelajaran"
              value={formData.capaianPembelajaran}
              onChange={handleChange}
              placeholder="Masukkan Capaian Pembelajaran sesuai fase Kurikulum Merdeka..."
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all min-h-[100px]"
            />
          </div>

          <div className="col-span-1 md:col-span-2 space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-sm font-semibold text-slate-700">Tujuan Pembelajaran (TP)</label>
              <button
                type="button"
                onClick={handleGenerateTP}
                disabled={isGeneratingTP || !formData.capaianPembelajaran}
                className={`text-xs px-3 py-1.5 rounded-full flex items-center gap-1.5 transition-colors border
                  ${isGeneratingTP || !formData.capaianPembelajaran 
                    ? 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed' 
                    : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                  }`}
              >
                {isGeneratingTP ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />}
                {isGeneratingTP ? 'Sedang Membuat...' : 'Generate Otomatis (Format ABCD)'}
              </button>
            </div>
            <textarea
              required
              name="tujuanPembelajaran"
              value={formData.tujuanPembelajaran}
              onChange={handleChange}
              placeholder="Klik 'Generate Otomatis' atau masukkan Tujuan Pembelajaran secara manual..."
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all min-h-[100px]"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Model Pembelajaran</label>
            <select
              name="modelPembelajaran"
              value={formData.modelPembelajaran}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white"
            >
              <option value="Problem Based Learning (PBL)">Problem Based Learning (PBL)</option>
              <option value="Project Based Learning (PjBL)">Project Based Learning (PjBL)</option>
              <option value="Discovery Learning">Discovery Learning</option>
              <option value="Inquiry Learning">Inquiry Learning</option>
              <option value="Cooperative Learning">Cooperative Learning</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Pendekatan</label>
            <input
              required
              name="pendekatan"
              value={formData.pendekatan}
              onChange={handleChange}
              placeholder="Contoh: Saintifik / TPACK / Diferensiasi"
              className="w-full px-4 py-2 rounded-lg border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            />
          </div>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 rounded-lg font-bold text-white shadow-md transition-all flex justify-center items-center gap-2
              ${isLoading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700 hover:shadow-lg active:scale-[0.99]'}
            `}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Memproses RPP Lengkap...
              </>
            ) : (
              'Generate RPP Sekarang'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputForm;