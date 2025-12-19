import { GoogleGenAI, Type, Schema } from "@google/genai";
import { RPPInput, RPPResponse } from "../types";

// Define the Schema for Structured Output
const rppSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    identitas: {
      type: Type.OBJECT,
      properties: {
        namaSekolah: { type: Type.STRING },
        mataPelajaran: { type: Type.STRING },
        kelasSemester: { type: Type.STRING },
        alokasiWaktu: { type: Type.STRING },
        topik: { type: Type.STRING },
      },
      required: ["namaSekolah", "mataPelajaran", "kelasSemester", "alokasiWaktu", "topik"],
    },
    capaianPembelajaran: { type: Type.STRING, description: "Capaian Pembelajaran sesuai input user" },
    tujuanPembelajaran: { type: Type.STRING, description: "Tujuan Pembelajaran sesuai input user" },
    dimensiProfil: {
      type: Type.OBJECT,
      properties: {
        keimanan: { type: Type.STRING, description: "DPL 1: Keimanan & Ketakwaan" },
        kewargaan: { type: Type.STRING, description: "DPL 2: Kewargaan" },
        penalaran: { type: Type.STRING, description: "DPL 3: Penalaran Kritis" },
        kreativitas: { type: Type.STRING, description: "DPL 4: Kreativitas" },
        kolaborasi: { type: Type.STRING, description: "DPL 5: Kolaborasi" },
        kemandirian: { type: Type.STRING, description: "DPL 6: Kemandirian" },
        kesehatan: { type: Type.STRING, description: "DPL 7: Kesehatan" },
        komunikasi: { type: Type.STRING, description: "DPL 8: Komunikasi" },
      },
      required: ["keimanan", "kewargaan", "penalaran", "kreativitas", "kolaborasi", "kemandirian", "kesehatan", "komunikasi"],
    },
    materi: {
      type: Type.OBJECT,
      properties: {
        pokok: { type: Type.STRING },
        sub: { type: Type.STRING },
      },
      required: ["pokok", "sub"],
    },
    desain: {
      type: Type.OBJECT,
      properties: {
        model: { type: Type.STRING },
        pendekatan: { type: Type.STRING },
        praktik: { type: Type.STRING, description: "Praktik Pedagogis" },
        lingkungan: { type: Type.STRING, description: "Lingkungan Pembelajaran" },
        kemitraan: { type: Type.STRING, description: "Kemitraan Pembelajaran" },
        lintasDisiplin: { type: Type.STRING, description: "Lintas Disiplin Ilmu" },
        digital: { type: Type.STRING, description: "Pemanfaatan Digital" },
      },
      required: ["model", "pendekatan", "praktik", "lingkungan", "kemitraan", "lintasDisiplin", "digital"],
    },
    langkahPembelajaran: {
      type: Type.ARRAY,
      description: "List pertemuan pembelajaran",
      items: {
        type: Type.OBJECT,
        properties: {
          pertemuanKe: { type: Type.INTEGER },
          awal: { 
            type: Type.ARRAY, 
            description: "Minimal 3 aktivitas: Salam, Apersepsi, Motivasi",
            items: { 
              type: Type.OBJECT,
              properties: {
                aktivitas: { type: Type.STRING },
                alokasiWaktu: { type: Type.STRING, description: "Misal: 5 menit" }
              },
              required: ["aktivitas", "alokasiWaktu"]
            } 
          },
          inti: {
            type: Type.ARRAY,
            description: "Minimal 3-5 aktivitas sesuai sintaks secara detail",
            items: {
              type: Type.OBJECT,
              properties: {
                sintaks: { type: Type.STRING, description: "Sintaks Model Pembelajaran" },
                aktivitas: { type: Type.STRING, description: "Aktivitas detail" },
                alokasiWaktu: { type: Type.STRING, description: "Misal: 15 menit" }
              },
              required: ["sintaks", "aktivitas", "alokasiWaktu"],
            },
          },
          penutup: { 
            type: Type.ARRAY, 
            description: "Minimal 3 aktivitas: Simpulan, Refleksi, Doa",
            items: { 
              type: Type.OBJECT,
              properties: {
                aktivitas: { type: Type.STRING },
                alokasiWaktu: { type: Type.STRING, description: "Misal: 5 menit" }
              },
              required: ["aktivitas", "alokasiWaktu"]
            } 
          },
        },
        required: ["pertemuanKe", "awal", "inti", "penutup"]
      },
    },
    pengalamanBelajar: { type: Type.STRING, description: "Deskripsi pengalaman belajar" },
    asesmen: {
      type: Type.OBJECT,
      properties: {
        awal: {
          type: Type.OBJECT,
          properties: {
            bentuk: { type: Type.STRING },
            teknik: { type: Type.STRING },
          },
          required: ["bentuk", "teknik"],
        },
        proses: {
          type: Type.OBJECT,
          properties: {
            bentuk: { type: Type.STRING },
            teknik: { type: Type.STRING },
          },
          required: ["bentuk", "teknik"],
        },
        akhir: {
          type: Type.OBJECT,
          properties: {
            bentuk: { type: Type.STRING },
            teknik: { type: Type.STRING },
          },
          required: ["bentuk", "teknik"],
        },
      },
      required: ["awal", "proses", "akhir"],
    },
    lampiranSoal: {
      type: Type.OBJECT,
      description: "Daftar soal asesmen minimal 5 butir per jenis",
      properties: {
        awal: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              nomor: { type: Type.INTEGER },
              pertanyaan: { type: Type.STRING },
              kunciJawaban: { type: Type.STRING },
              skor: { type: Type.INTEGER, description: "Skor soal sesuai kesulitan" },
            },
            required: ["nomor", "pertanyaan", "kunciJawaban", "skor"],
          },
        },
        proses: {
          type: Type.ARRAY,
           items: {
            type: Type.OBJECT,
            properties: {
              nomor: { type: Type.INTEGER },
              pertanyaan: { type: Type.STRING },
              kunciJawaban: { type: Type.STRING },
              skor: { type: Type.INTEGER, description: "Skor soal sesuai kesulitan" },
            },
            required: ["nomor", "pertanyaan", "kunciJawaban", "skor"],
          },
        },
        akhir: {
          type: Type.ARRAY,
           items: {
            type: Type.OBJECT,
            properties: {
              nomor: { type: Type.INTEGER },
              pertanyaan: { type: Type.STRING },
              kunciJawaban: { type: Type.STRING },
              skor: { type: Type.INTEGER, description: "Skor soal sesuai kesulitan" },
            },
            required: ["nomor", "pertanyaan", "kunciJawaban", "skor"],
          },
        },
      },
      required: ["awal", "proses", "akhir"],
    },
    refleksi: {
      type: Type.OBJECT,
      properties: {
        guru: { type: Type.STRING },
        siswa: { type: Type.STRING },
      },
      required: ["guru", "siswa"],
    },
    lkpd: {
      type: Type.OBJECT,
      description: "Lembar Kerja Peserta Didik",
      properties: {
        judul: { type: Type.STRING },
        petunjuk: { type: Type.ARRAY, items: { type: Type.STRING } },
        langkahKegiatan: { type: Type.ARRAY, items: { type: Type.STRING } },
        pertanyaanDiskusi: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["judul", "petunjuk", "langkahKegiatan", "pertanyaanDiskusi"]
    },
    lembarObservasi: {
      type: Type.ARRAY,
      description: "Aspek-aspek sikap yang diobservasi",
      items: {
        type: Type.OBJECT,
        properties: {
          aspek: { type: Type.STRING, description: "Misal: Kerjasama" },
          indikator: { type: Type.STRING, description: "Misal: Peserta didik aktif diskusi" }
        },
        required: ["aspek", "indikator"]
      }
    },
    rubrikPenilaian: {
      type: Type.ARRAY,
      description: "Rubrik penilaian detail",
      items: {
        type: Type.OBJECT,
        properties: {
          kriteria: { type: Type.STRING },
          skor4: { type: Type.STRING, description: "Deskripsi untuk skor sangat baik" },
          skor3: { type: Type.STRING, description: "Deskripsi untuk skor baik" },
          skor2: { type: Type.STRING, description: "Deskripsi untuk skor cukup" },
          skor1: { type: Type.STRING, description: "Deskripsi untuk skor kurang" }
        },
        required: ["kriteria", "skor4", "skor3", "skor2", "skor1"]
      }
    }
  },
  required: [
    "identitas",
    "capaianPembelajaran",
    "tujuanPembelajaran",
    "dimensiProfil",
    "materi",
    "desain",
    "langkahPembelajaran",
    "pengalamanBelajar",
    "asesmen",
    "lampiranSoal",
    "refleksi",
    "lkpd",
    "lembarObservasi",
    "rubrikPenilaian"
  ],
};

const modelName = "gemini-3-flash-preview";

// Helper to ensure key is present
const getApiKey = () => {
  const key = process.env.API_KEY;
  if (!key || key.trim() === '') {
    throw new Error("API Key tidak ditemukan. Harap atur environment variable 'API_KEY' atau 'GEMINI_API_KEY'.");
  }
  return key;
};

export const generateTujuanPembelajaran = async (
  capaianPembelajaran: string,
  mataPelajaran: string,
  topik: string,
  kelas: string
): Promise<string> => {
  if (!capaianPembelajaran) return "";

  try {
    const genAI = new GoogleGenAI({ apiKey: getApiKey() });
    
    const prompt = `
      Anda adalah ahli Kurikulum Merdeka. 
      Tugas anda adalah merumuskan TUJUAN PEMBELAJARAN (TP) yang spesifik berdasarkan input berikut:
      
      Mata Pelajaran: ${mataPelajaran}
      Kelas: ${kelas}
      Topik: ${topik}
      Capaian Pembelajaran (CP): "${capaianPembelajaran}"

      Instruksi:
      1. Buatlah daftar Tujuan Pembelajaran yang diturunkan langsung dari CP tersebut.
      2. GUNAKAN FORMAT ABCD (Audience, Behavior, Condition, Degree) dalam setiap poinnya.
         - Audience: Peserta didik
         - Behavior: Kata kerja operasional (KKO) yang terukur
         - Condition: Kondisi pembelajaran (misal: melalui diskusi, melalui observasi, dll)
         - Degree: Kualitas atau tingkatan pencapaian
      
      Contoh Output yang diharapkan:
      1. Melalui kegiatan diskusi kelompok (C), peserta didik (A) mampu menganalisis dampak perubahan lingkungan (B) dengan tepat (D).
      2. Setelah melakukan observasi lapangan (C), peserta didik (A) dapat merancang solusi daur ulang limbah (B) sesuai prosedur (D).

      Berikan HANYA daftar poin-poin Tujuan Pembelajaran saja tanpa pembuka atau penutup.
    `;

    const response = await genAI.models.generateContent({
      model: modelName,
      contents: prompt,
    });
    return response.text?.trim() || "";
  } catch (error: any) {
    console.error("Error generating TP:", error);
    throw new Error(error.message || "Gagal menghasilkan Tujuan Pembelajaran");
  }
};

export const generateRPP = async (input: RPPInput): Promise<RPPResponse> => {
  try {
    const genAI = new GoogleGenAI({ apiKey: getApiKey() });
    
    const prompt = `
      Anda adalah APLIKASI GENERATOR RENCANA PELAKSANAAN PEMBELAJARAN (RPP) untuk jenjang SMK/SMA/SMP sesuai Kurikulum Merdeka.
      
      Tugas anda adalah membuat isi RPP berdasarkan input berikut:
      
      Nama Sekolah: ${input.namaSekolah}
      Mata Pelajaran: ${input.mataPelajaran}
      Kelas/Semester: ${input.kelasSemester}
      Alokasi Waktu (Total): ${input.alokasiWaktu}
      Jumlah Pertemuan: ${input.jumlahPertemuan}
      Topik Pembelajaran: ${input.topik}
      Model Pembelajaran: ${input.modelPembelajaran}
      Pendekatan: ${input.pendekatan}

      Capaian Pembelajaran (CP): ${input.capaianPembelajaran}
      Tujuan Pembelajaran (TP): ${input.tujuanPembelajaran}
      
      ATURAN UTAMA:
      1. Anda WAJIB menggunakan "Capaian Pembelajaran" dan "Tujuan Pembelajaran" di atas secara PERSIS dalam output JSON. Jangan mengubah atau mengarang ulang bagian ini.
      2. Seluruh bagian lain (Langkah Pembelajaran, Asesmen, Materi, Profil Pelajar Pancasila, dll) harus dirancang menyesuaikan dan selaras dengan CP dan TP yang diberikan tersebut.
      3. PENTING - LANGKAH PEMBELAJARAN:
         - Buatlah rincian untuk ${input.jumlahPertemuan} pertemuan.
         - PASTIKAN AKTIVITAS BERVARIASI DAN MENDETAIL (JANGAN HANYA 1 BARIS).
         - Kegiatan Awal (WAJIB MINIMAL 3 ITEM): Harus mencakup Salam & Doa, Absensi, Apersepsi, Pertanyaan Pemantik, dan Penyampaian Tujuan.
         - Kegiatan Inti (WAJIB MINIMAL 3-5 ITEM): Pecah langkah sesuai Sintaks Model Pembelajaran. Jangan gabungkan semua dalam satu kalimat. Contoh: 'Siswa mengamati video...', 'Siswa berdiskusi dalam kelompok...', 'Siswa mempresentasikan...'.
         - Kegiatan Penutup (WAJIB MINIMAL 3 ITEM): Harus mencakup Kesimpulan, Refleksi, Asesmen/Post-test, Tindak lanjut, dan Doa Penutup.
         - WAJIB menyertakan ALOKASI WAKTU (misal: "10 Menit", "50 Menit") untuk setiap item aktivitas secara logis.
      4. WAJIB membuat "Lampiran Soal" yang berisi MINIMAL 5 butir soal beserta kunci jawaban untuk masing-masing: Asesmen Awal, Asesmen Proses, dan Asesmen Akhir.
      5. PENTING: Pada Lampiran Soal, WAJIB menyertakan "Skor" untuk setiap soal.
      
      ATURAN TAMBAHAN (LAMPIRAN WAJIB):
      Selain soal, anda WAJIB menyertakan 3 lampiran berikut secara mendetail dan aplikatif:
      1. LKPD (Lembar Kerja Peserta Didik): Berisi judul kegiatan, petunjuk belajar, langkah-langkah kegiatan yang runtut, dan pertanyaan diskusi/refleksi untuk siswa.
      2. Lembar Observasi Sikap: Tabel aspek penilaian sikap dan indikator perilakunya (contoh: Kerjasama, Keaktifan, Bernalar Kritis).
      3. Rubrik Penilaian: Tabel kriteria penilaian asesmen dengan deskripsi jelas untuk skor 4, 3, 2, dan 1.
      
      ATURAN KHUSUS MODEL PEMBELAJARAN UNTUK SINTAKS KEGIATAN INTI:
      - PjBL (Project Based Learning): Gunakan sintaks proyek (pertanyaan mendasar, desain proyek, jadwal, monitor, uji hasil, evaluasi).
      - PBL (Problem Based Learning): Gunakan sintaks orientasi masalah, investigasi, penyajian, refleksi.
      - Discovery Learning: Stimulasi, identifikasi, pengolahan data, verifikasi.
      - Inquiry: Merumuskan masalah, hipotesis, eksperimen, kesimpulan.
      - Cooperative Learning: Kerja kelompok, diskusi, presentasi.
      
      Isilah semua komponen dengan bahasa formal, baku, dan lengkap.
    `;

    const response = await genAI.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: rppSchema,
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as RPPResponse;
    }
    throw new Error("No response text generated from model");
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    // Re-throw the message so UI can display it
    throw new Error(error.message || "Gagal menghasilkan RPP.");
  }
};