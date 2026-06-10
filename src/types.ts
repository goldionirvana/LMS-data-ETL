export interface StudentRow {
  id: string; // e.g. SISWA-101
  nama: string;
  email: string;
  tanggal_registrasi: string; // YYYY-MM-DD
  status: 'Aktif' | 'Skors' | 'Lulus';
  total_kursus: number;
  terakhir_login: string; // YYYY-MM-DD HH:mm
  progress_belajar: number; // 0 - 100
}

export interface InstructorRow {
  id: string; // e.g. GURU-201
  nama: string;
  email: string;
  bidang: string;
  tanggal_bergabung: string; // YYYY-MM-DD
  total_kursus: number;
  status_kontrak: 'Tetap' | 'Kontrak' | 'Eksternal';
  rating: number; // 1.0 - 5.0
}

export interface CourseRow {
  id: string; // e.g. KURSUS-301
  judul_kursus: string;
  kategori: string;
  harga: number; // Rupiah
  tanggal_rilis: string; // YYYY-MM-DD
  jumlah_siswa: number;
  durasi_jam: number;
  status: 'Rilis' | 'Draf';
}

export interface EnrollmentRow {
  id: string; // e.g. DAFTAR-401
  siswa_id: string;
  nama_siswa: string;
  kursus_id: string;
  judul_kursus: string;
  tanggal_daftar: string; // YYYY-MM-DD
  biaya: number; // Rupiah
  status_pembayaran: 'Lunas' | 'Pending' | 'Batal';
  progress_selesai: number; // 0 - 100
}

export interface GradeRow {
  id: string; // e.g. TUGAS-501
  nama_siswa: string;
  judul_kursus: string;
  nama_tugas: string;
  tanggal_kumpul: string; // YYYY-MM-DD
  nilai: number; // 0 - 100
  status_kelulusan: 'Lulus' | 'Remedial';
  feedback: string;
}

export interface ActivityLogRow {
  id: string; // e.g. LOG-601
  waktu_aktivitas: string; // YYYY-MM-DD HH:mm:ss
  nama_pengguna: string;
  peran: 'Siswa' | 'Guru' | 'Admin';
  tipe_aktivitas: string;
  keterangan: string;
  alamat_ip: string;
}

export type LMSDatabaseTable = 
  | 'siswa' 
  | 'guru' 
  | 'kursus' 
  | 'pendaftaran' 
  | 'nilai_tugas' 
  | 'aktivitas_log';

export interface DateRange {
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
}

export interface TableDefinition {
  id: LMSDatabaseTable;
  name: string;
  description: string;
  dateColumn: string; // properties that use date for filtering
  columns: {
    key: string;
    label: string;
    type: 'string' | 'number' | 'percentage' | 'currency' | 'status' | 'date';
  }[];
}
