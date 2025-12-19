export interface RPPInput {
  namaSekolah: string;
  mataPelajaran: string;
  kelasSemester: string;
  alokasiWaktu: string;
  jumlahPertemuan: number;
  topik: string;
  modelPembelajaran: string;
  pendekatan: string;
  capaianPembelajaran: string;
  tujuanPembelajaran: string;
}

// Structures matching the required Table sections

export interface Identity {
  namaSekolah: string;
  mataPelajaran: string;
  kelasSemester: string;
  alokasiWaktu: string;
  topik: string;
}

export interface ProfilLulusan {
  keimanan: string; // DPL 1
  kewargaan: string; // DPL 2
  penalaran: string; // DPL 3
  kreativitas: string; // DPL 4
  kolaborasi: string; // DPL 5
  kemandirian: string; // DPL 6
  kesehatan: string; // DPL 7
  komunikasi: string; // DPL 8
}

export interface Materi {
  pokok: string;
  sub: string;
}

export interface Desain {
  model: string;
  pendekatan: string;
  praktik: string;
  lingkungan: string;
  kemitraan: string;
  lintasDisiplin: string;
  digital: string;
}

export interface KegiatanItem {
  aktivitas: string;
  alokasiWaktu: string;
}

export interface SintaksItem {
  sintaks: string;
  aktivitas: string;
  alokasiWaktu: string;
}

export interface Pertemuan {
  pertemuanKe: number;
  awal: KegiatanItem[];
  inti: SintaksItem[];
  penutup: KegiatanItem[];
}

export interface AsesmenDetail {
  bentuk: string;
  teknik: string;
}

export interface Asesmen {
  awal: AsesmenDetail;
  proses: AsesmenDetail;
  akhir: AsesmenDetail;
}

export interface SoalItem {
  nomor: number;
  pertanyaan: string;
  kunciJawaban: string;
  skor: number;
}

export interface LampiranSoal {
  awal: SoalItem[];
  proses: SoalItem[];
  akhir: SoalItem[];
}

export interface Refleksi {
  guru: string;
  siswa: string;
}

// New Interfaces for Attachments
export interface LKPDData {
  judul: string;
  petunjuk: string[];
  langkahKegiatan: string[];
  pertanyaanDiskusi: string[];
}

export interface ObservasiItem {
  aspek: string;
  indikator: string;
}

export interface RubrikItem {
  kriteria: string;
  skor4: string; // Sangat Baik
  skor3: string; // Baik
  skor2: string; // Cukup
  skor1: string; // Kurang
}

export interface RPPResponse {
  identitas: Identity;
  capaianPembelajaran: string;
  tujuanPembelajaran: string;
  dimensiProfil: ProfilLulusan;
  materi: Materi;
  desain: Desain;
  langkahPembelajaran: Pertemuan[]; // Array of meetings
  pengalamanBelajar: string;
  asesmen: Asesmen;
  lampiranSoal: LampiranSoal;
  refleksi: Refleksi;
  // New Fields
  lkpd: LKPDData;
  lembarObservasi: ObservasiItem[];
  rubrikPenilaian: RubrikItem[];
}