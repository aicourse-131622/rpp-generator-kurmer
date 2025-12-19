import React from 'react';
import { RPPResponse, SoalItem } from '../types';

interface RPPDisplayProps {
  data: RPPResponse;
}

// Helper to render table rows standard style
const TableRow = ({ label, value, isHeader = false }: { label: string; value?: string | React.ReactNode; isHeader?: boolean }) => (
  <tr>
    <td className={`border border-black p-2 align-top ${isHeader ? 'font-bold bg-gray-100 w-1/3' : 'w-1/3 font-semibold'}`}>
      {label}
    </td>
    <td className="border border-black p-2 align-top w-2/3">
      {value}
    </td>
  </tr>
);

const SectionHeader = ({ title }: { title: string }) => (
  <h3 className="text-lg font-bold mt-6 mb-2 uppercase border-b-2 border-black inline-block">{title}</h3>
);

const SoalTable = ({ title, items }: { title: string, items: SoalItem[] }) => (
  <div className="mb-6">
    <h4 className="font-bold text-md mb-2 mt-2">{title}</h4>
    <table className="w-full border-collapse border border-black text-sm">
      <thead>
        <tr className="bg-gray-200">
          <th className="border border-black p-2 w-10 text-center">No</th>
          <th className="border border-black p-2 text-left w-1/2">Pertanyaan</th>
          <th className="border border-black p-2 text-left">Kunci Jawaban</th>
          <th className="border border-black p-2 text-center w-20">Skor</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, idx) => (
          <tr key={idx}>
            <td className="border border-black p-2 text-center align-top">{item.nomor}</td>
            <td className="border border-black p-2 align-top">{item.pertanyaan}</td>
            <td className="border border-black p-2 align-top italic">{item.kunciJawaban}</td>
            <td className="border border-black p-2 text-center align-top font-semibold">{item.skor}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const RPPDisplay: React.FC<RPPDisplayProps> = ({ data }) => {
  return (
    <div className="rpp-container bg-white shadow-2xl p-8 md:p-12 max-w-5xl mx-auto border border-gray-200 min-h-screen text-black font-serif leading-relaxed">
      
      {/* Title */}
      <div className="text-center mb-8 border-b-4 border-double border-black pb-4">
        <h1 className="text-2xl font-bold uppercase tracking-wider">Rencana Pelaksanaan Pembelajaran</h1>
        <h2 className="text-xl font-semibold mt-1">Kurikulum Merdeka</h2>
      </div>

      {/* A. IDENTITAS PEMBELAJARAN */}
      <SectionHeader title="A. IDENTITAS PEMBELAJARAN" />
      <table className="w-full border-collapse border border-black mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black p-2 text-left w-1/3">Komponen</th>
            <th className="border border-black p-2 text-left w-2/3">Uraian</th>
          </tr>
        </thead>
        <tbody>
          <TableRow label="Nama Sekolah" value={data.identitas.namaSekolah} />
          <TableRow label="Mata Pelajaran" value={data.identitas.mataPelajaran} />
          <TableRow label="Kelas/Semester" value={data.identitas.kelasSemester} />
          <TableRow label="Alokasi Waktu (JP)" value={data.identitas.alokasiWaktu} />
          <TableRow label="Topik Pembelajaran" value={data.identitas.topik} />
        </tbody>
      </table>

      {/* B. CAPAIAN PEMBELAJARAN */}
      <SectionHeader title="B. CAPAIAN PEMBELAJARAN" />
      <table className="w-full border-collapse border border-black mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black p-2 text-left">Uraian</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-black p-4 text-justify whitespace-pre-line">
              {data.capaianPembelajaran}
            </td>
          </tr>
        </tbody>
      </table>

      {/* C. TUJUAN PEMBELAJARAN */}
      <SectionHeader title="C. TUJUAN PEMBELAJARAN" />
      <table className="w-full border-collapse border border-black mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black p-2 text-left">Uraian</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-black p-4 text-justify whitespace-pre-line">
              {data.tujuanPembelajaran}
            </td>
          </tr>
        </tbody>
      </table>

      {/* D. DIMENSI PROFIL LULUSAN */}
      <SectionHeader title="D. DIMENSI PROFIL LULUSAN" />
      <table className="w-full border-collapse border border-black mb-6 text-sm">
        <tbody>
          <tr className="bg-gray-100 font-bold text-center">
            <td className="border border-black p-2 w-1/4">DPL 1</td>
            <td className="border border-black p-2 w-1/4">DPL 2</td>
            <td className="border border-black p-2 w-1/4">DPL 3</td>
            <td className="border border-black p-2 w-1/4">DPL 4</td>
          </tr>
          <tr className="text-center align-top h-24">
            <td className="border border-black p-2">
              <div className="font-semibold mb-1">Keimanan & Ketakwaan</div>
              <div className="text-xs">{data.dimensiProfil.keimanan}</div>
            </td>
            <td className="border border-black p-2">
              <div className="font-semibold mb-1">Kewargaan</div>
              <div className="text-xs">{data.dimensiProfil.kewargaan}</div>
            </td>
            <td className="border border-black p-2">
              <div className="font-semibold mb-1">Penalaran Kritis</div>
              <div className="text-xs">{data.dimensiProfil.penalaran}</div>
            </td>
            <td className="border border-black p-2">
              <div className="font-semibold mb-1">Kreativitas</div>
              <div className="text-xs">{data.dimensiProfil.kreativitas}</div>
            </td>
          </tr>
          <tr className="bg-gray-100 font-bold text-center">
            <td className="border border-black p-2">DPL 5</td>
            <td className="border border-black p-2">DPL 6</td>
            <td className="border border-black p-2">DPL 7</td>
            <td className="border border-black p-2">DPL 8</td>
          </tr>
          <tr className="text-center align-top h-24">
            <td className="border border-black p-2">
              <div className="font-semibold mb-1">Kolaborasi</div>
              <div className="text-xs">{data.dimensiProfil.kolaborasi}</div>
            </td>
            <td className="border border-black p-2">
              <div className="font-semibold mb-1">Kemandirian</div>
              <div className="text-xs">{data.dimensiProfil.kemandirian}</div>
            </td>
            <td className="border border-black p-2">
              <div className="font-semibold mb-1">Kesehatan</div>
              <div className="text-xs">{data.dimensiProfil.kesehatan}</div>
            </td>
            <td className="border border-black p-2">
              <div className="font-semibold mb-1">Komunikasi</div>
              <div className="text-xs">{data.dimensiProfil.komunikasi}</div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* E. MATERI PELAJARAN */}
      <SectionHeader title="E. MATERI PELAJARAN" />
      <table className="w-full border-collapse border border-black mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black p-2 text-left w-1/3">Materi</th>
            <th className="border border-black p-2 text-left w-2/3">Uraian</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-black p-2 font-semibold">Materi Pokok</td>
            <td className="border border-black p-2">{data.materi.pokok}</td>
          </tr>
          <tr>
            <td className="border border-black p-2 font-semibold">Submateri</td>
            <td className="border border-black p-2">{data.materi.sub}</td>
          </tr>
        </tbody>
      </table>

      {/* F. DESAIN PEMBELAJARAN */}
      <SectionHeader title="F. DESAIN PEMBELAJARAN" />
      <table className="w-full border-collapse border border-black mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black p-2 text-left w-1/3">Komponen</th>
            <th className="border border-black p-2 text-left w-2/3">Uraian</th>
          </tr>
        </thead>
        <tbody>
          <TableRow label="Model Pembelajaran" value={data.desain.model} />
          <TableRow label="Pendekatan" value={data.desain.pendekatan} />
          <TableRow label="Praktik Pedagogis" value={data.desain.praktik} />
          <TableRow label="Lingkungan Pembelajaran" value={data.desain.lingkungan} />
          <TableRow label="Kemitraan Pembelajaran" value={data.desain.kemitraan} />
          <TableRow label="Lintas Disiplin Ilmu" value={data.desain.lintasDisiplin} />
          <TableRow label="Pemanfaatan Digital" value={data.desain.digital} />
        </tbody>
      </table>

      {/* G. LANGKAH-LANGKAH PEMBELAJARAN */}
      <SectionHeader title="G. LANGKAH-LANGKAH PEMBELAJARAN" />
      
      {data.langkahPembelajaran.map((pertemuan, index) => (
        <div key={index} className="mb-10 break-inside-avoid">
          <div className="bg-slate-100 border border-black p-2 font-bold mb-2 text-center uppercase tracking-wider">
            Pertemuan Ke-{pertemuan.pertemuanKe}
          </div>

          <table className="w-full border-collapse border border-black mb-6">
            <thead>
              <tr className="bg-gray-200">
                <th className="border border-black p-2 w-10 text-center">No</th>
                <th className="border border-black p-2 w-1/4 text-left">Sintaks / Tahapan</th>
                <th className="border border-black p-2 text-left">Aktivitas Pembelajaran</th>
                <th className="border border-black p-2 w-32 text-center">Alokasi Waktu</th>
              </tr>
            </thead>
            <tbody>
              {/* 1. Kegiatan Awal */}
              <tr className="bg-gray-100">
                <td colSpan={4} className="border border-black p-2 font-bold text-sm">
                  1. Kegiatan Awal (Berkesan & Bermakna)
                </td>
              </tr>
              {pertemuan.awal.map((act, idx) => (
                <tr key={`awal-${idx}`}>
                  <td className="border border-black p-2 text-center align-top">{idx + 1}</td>
                  <td className="border border-black p-2 align-top text-center">-</td>
                  <td className="border border-black p-2 align-top">{act.aktivitas}</td>
                  <td className="border border-black p-2 text-center align-top text-sm">{act.alokasiWaktu}</td>
                </tr>
              ))}

              {/* 2. Kegiatan Inti */}
              <tr className="bg-gray-100">
                <td colSpan={4} className="border border-black p-2 font-bold text-sm">
                  2. Kegiatan Inti (Berkesadaran, Bermakna, Menggembirakan)
                </td>
              </tr>
              {pertemuan.inti.map((step, idx) => (
                <tr key={`inti-${idx}`}>
                  <td className="border border-black p-2 text-center align-top">{idx + 1}</td>
                  <td className="border border-black p-2 font-semibold align-top">{step.sintaks}</td>
                  <td className="border border-black p-2 align-top whitespace-pre-line">{step.aktivitas}</td>
                  <td className="border border-black p-2 text-center align-top text-sm">{step.alokasiWaktu}</td>
                </tr>
              ))}

              {/* 3. Kegiatan Penutup */}
              <tr className="bg-gray-100">
                <td colSpan={4} className="border border-black p-2 font-bold text-sm">
                  3. Kegiatan Penutup (Berkesadaran)
                </td>
              </tr>
              {pertemuan.penutup.map((act, idx) => (
                <tr key={`penutup-${idx}`}>
                  <td className="border border-black p-2 text-center align-top">{idx + 1}</td>
                  <td className="border border-black p-2 align-top text-center">-</td>
                  <td className="border border-black p-2 align-top">{act.aktivitas}</td>
                  <td className="border border-black p-2 text-center align-top text-sm">{act.alokasiWaktu}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {/* H. PENGALAMAN BELAJAR */}
      <SectionHeader title="H. PENGALAMAN BELAJAR" />
      <table className="w-full border-collapse border border-black mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black p-2 text-left">Uraian</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-black p-4 text-justify whitespace-pre-line">
              {data.pengalamanBelajar}
            </td>
          </tr>
        </tbody>
      </table>

      {/* I. ASESMEN PEMBELAJARAN */}
      <SectionHeader title="I. ASESMEN PEMBELAJARAN" />
      <table className="w-full border-collapse border border-black mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black p-2 text-left w-1/4">Jenis Asesmen</th>
            <th className="border border-black p-2 text-left w-1/3">Bentuk</th>
            <th className="border border-black p-2 text-left">Teknik</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-black p-2 font-semibold">Asesmen Awal</td>
            <td className="border border-black p-2">{data.asesmen.awal.bentuk}</td>
            <td className="border border-black p-2">{data.asesmen.awal.teknik}</td>
          </tr>
          <tr>
            <td className="border border-black p-2 font-semibold">Asesmen Proses</td>
            <td className="border border-black p-2">{data.asesmen.proses.bentuk}</td>
            <td className="border border-black p-2">{data.asesmen.proses.teknik}</td>
          </tr>
          <tr>
            <td className="border border-black p-2 font-semibold">Asesmen Akhir</td>
            <td className="border border-black p-2">{data.asesmen.akhir.bentuk}</td>
            <td className="border border-black p-2">{data.asesmen.akhir.teknik}</td>
          </tr>
        </tbody>
      </table>

      {/* Lampiran Soal - Directly after I */}
      <SectionHeader title="LAMPIRAN SOAL ASESMEN" />
      <div className="space-y-6 mb-6">
        <SoalTable title="A. Asesmen Awal" items={data.lampiranSoal.awal} />
        <SoalTable title="B. Asesmen Proses" items={data.lampiranSoal.proses} />
        <SoalTable title="C. Asesmen Akhir" items={data.lampiranSoal.akhir} />
      </div>

      {/* J. REFLEKSI PEMBELAJARAN */}
      <SectionHeader title="J. REFLEKSI PEMBELAJARAN" />
      <table className="w-full border-collapse border border-black mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black p-2 text-left w-1/2">Refleksi Guru</th>
            <th className="border border-black p-2 text-left w-1/2">Refleksi Peserta Didik</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-black p-4 align-top whitespace-pre-line text-sm">
              {data.refleksi.guru}
            </td>
            <td className="border border-black p-4 align-top whitespace-pre-line text-sm">
              {data.refleksi.siswa}
            </td>
          </tr>
        </tbody>
      </table>

      {/* Signature Section */}
      <div className="mt-16 flex justify-between px-8 break-inside-avoid">
        <div className="text-center">
          <p>Mengetahui,</p>
          <p className="mb-20">Kepala Sekolah</p>
          <p className="border-b border-black w-48 mx-auto"></p>
          <p>NIP. ..........................</p>
        </div>
        <div className="text-center">
          <p>................., ................. 2025</p>
          <p className="mb-20">Guru Mata Pelajaran</p>
          <p className="border-b border-black w-48 mx-auto"></p>
          <p>NIP. ..........................</p>
        </div>
      </div>

      {/* START OF NEW ATTACHMENTS (After Signature) */}
      <div style={{ pageBreakBefore: 'always' }} className="mt-10 print:break-before-page">
        
        {/* LKPD */}
        <SectionHeader title="LAMPIRAN 1: LEMBAR KERJA PESERTA DIDIK (LKPD)" />
        <div className="border border-black p-6 mb-8 bg-white">
          <h3 className="text-center font-bold text-xl mb-4 border-b border-black pb-2">{data.lkpd.judul}</h3>
          
          <div className="mb-4">
            <h4 className="font-bold underline mb-2">Petunjuk Belajar:</h4>
            <ul className="list-disc pl-5">
              {data.lkpd.petunjuk.map((item, i) => (
                <li key={i} className="mb-1">{item}</li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
            <h4 className="font-bold underline mb-2">Langkah Kegiatan:</h4>
            <ul className="list-decimal pl-5">
              {data.lkpd.langkahKegiatan.map((item, i) => (
                <li key={i} className="mb-1">{item}</li>
              ))}
            </ul>
          </div>

          <div className="mb-4">
             <h4 className="font-bold underline mb-2">Pertanyaan Diskusi:</h4>
             <div className="space-y-4">
               {data.lkpd.pertanyaanDiskusi.map((q, i) => (
                 <div key={i} className="border border-black p-4 h-24 relative">
                    <span className="absolute top-2 left-2 font-semibold">{i + 1}. {q}</span>
                 </div>
               ))}
             </div>
          </div>
        </div>

        {/* LEMBAR OBSERVASI */}
        <SectionHeader title="LAMPIRAN 2: LEMBAR OBSERVASI SIKAP" />
        <table className="w-full border-collapse border border-black mb-8">
          <thead>
            <tr className="bg-gray-200">
               <th className="border border-black p-2 text-center w-12">No</th>
               <th className="border border-black p-2 text-left">Aspek Penilaian</th>
               <th className="border border-black p-2 text-left">Indikator Perilaku</th>
               <th className="border border-black p-2 text-center w-32">Skor (1-4)</th>
            </tr>
          </thead>
          <tbody>
            {data.lembarObservasi.map((item, idx) => (
              <tr key={idx}>
                <td className="border border-black p-2 text-center">{idx + 1}</td>
                <td className="border border-black p-2 font-semibold">{item.aspek}</td>
                <td className="border border-black p-2">{item.indikator}</td>
                <td className="border border-black p-2"></td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* RUBRIK PENILAIAN */}
        <SectionHeader title="LAMPIRAN 3: RUBRIK PENILAIAN" />
        <table className="w-full border-collapse border border-black text-xs md:text-sm">
          <thead>
            <tr className="bg-gray-200 text-center">
               <th className="border border-black p-2 w-1/5">Kriteria</th>
               <th className="border border-black p-2 w-1/5">Sangat Baik (4)</th>
               <th className="border border-black p-2 w-1/5">Baik (3)</th>
               <th className="border border-black p-2 w-1/5">Cukup (2)</th>
               <th className="border border-black p-2 w-1/5">Kurang (1)</th>
            </tr>
          </thead>
          <tbody>
            {data.rubrikPenilaian.map((item, idx) => (
              <tr key={idx}>
                <td className="border border-black p-2 font-bold bg-gray-50">{item.kriteria}</td>
                <td className="border border-black p-2">{item.skor4}</td>
                <td className="border border-black p-2">{item.skor3}</td>
                <td className="border border-black p-2">{item.skor2}</td>
                <td className="border border-black p-2">{item.skor1}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </div>
  );
};

export default RPPDisplay;