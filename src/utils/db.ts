import { 
  StudentRow, 
  InstructorRow, 
  CourseRow, 
  EnrollmentRow, 
  GradeRow, 
  ActivityLogRow, 
  TableDefinition,
  LMSDatabaseTable
} from '../types';

// Table Declarations & Schema Definitions
export const lmsTables: TableDefinition[] = [
  {
    id: 'siswa',
    name: 'tb_siswa (Siswa)',
    description: 'Menyimpan data identitas, status akademik, dan progress belajar seluruh siswa terdaftar.',
    dateColumn: 'tanggal_registrasi',
    columns: [
      { key: 'id', label: 'ID Siswa', type: 'string' },
      { key: 'nama', label: 'Nama Lengkap', type: 'string' },
      { key: 'email', label: 'Alamat Email', type: 'string' },
      { key: 'tanggal_registrasi', label: 'Tanggal Registrasi', type: 'date' },
      { key: 'status', label: 'Status Utama', type: 'status' },
      { key: 'total_kursus', label: 'Mata Kuliah', type: 'number' },
      { key: 'progress_belajar', label: 'Progress Belajar', type: 'percentage' },
      { key: 'terakhir_login', label: 'Koneksi Terakhir', type: 'string' },
    ]
  },
  {
    id: 'guru',
    name: 'tb_guru (Instruktur)',
    description: 'Daftar pengajar aktif, keahlian khusus, status kontrak kerja, beserta penilaian rata-rata siswa.',
    dateColumn: 'tanggal_bergabung',
    columns: [
      { key: 'id', label: 'ID Dosen', type: 'string' },
      { key: 'nama', label: 'Nama Pengajar', type: 'string' },
      { key: 'email', label: 'Email Resmi', type: 'string' },
      { key: 'bidang', label: 'Keahlian Utama', type: 'string' },
      { key: 'tanggal_bergabung', label: 'Mulai Bergabung', type: 'date' },
      { key: 'total_kursus', label: 'Kelas Diampu', type: 'number' },
      { key: 'status_kontrak', label: 'Skema Hubungan Kerja', type: 'status' },
      { key: 'rating', label: 'Rating Evaluasi', type: 'number' },
    ]
  },
  {
    id: 'kursus',
    name: 'tb_kursus (Silabus)',
    description: 'Manajemen kurikulum kelas, kategori materi, harga pendaftaran, dan metrik publikasi.',
    dateColumn: 'tanggal_rilis',
    columns: [
      { key: 'id', label: 'ID Kelas', type: 'string' },
      { key: 'judul_kursus', label: 'Judul Kursus', type: 'string' },
      { key: 'kategori', label: 'Sektor / Kategori', type: 'string' },
      { key: 'harga', label: 'Tarif Pendaftaran', type: 'currency' },
      { key: 'tanggal_rilis', label: 'Tanggal Launching', type: 'date' },
      { key: 'jumlah_siswa', label: 'Peminat Aktif', type: 'number' },
      { key: 'durasi_jam', label: 'Beban Belajar (Jam)', type: 'number' },
      { key: 'status', label: 'Status Publikasi', type: 'status' },
    ]
  },
  {
    id: 'pendaftaran',
    name: 'tb_pendaftaran (Log Transaksi)',
    description: 'Histori transaksi pembelian kelas oleh siswa, progres keterbacaan kelas, serta status pembayaran.',
    dateColumn: 'tanggal_daftar',
    columns: [
      { key: 'id', label: 'Nomor Transaksi', type: 'string' },
      { key: 'nama_siswa', label: 'Pembeli (Siswa)', type: 'string' },
      { key: 'judul_kursus', label: 'Modul Dibeli', type: 'string' },
      { key: 'tanggal_daftar', label: 'Tanggal Transaksi', type: 'date' },
      { key: 'biaya', label: 'Nominal Bayar', type: 'currency' },
      { key: 'status_pembayaran', label: 'Keterangan Invoice', type: 'status' },
      { key: 'progress_selesai', label: 'Penyelesaian Kelas', type: 'percentage' },
    ]
  },
  {
    id: 'nilai_tugas',
    name: 'tb_nilai_tugas (Evaluasi Mandiri)',
    description: 'Hasil penilaian esai dan kuis berkala siswa untuk mengukur pemahaman materi LMS.',
    dateColumn: 'tanggal_kumpul',
    columns: [
      { key: 'id', label: 'ID Penyerahan', type: 'string' },
      { key: 'nama_siswa', label: 'Nama Siswa', type: 'string' },
      { key: 'judul_kursus', label: 'Modul Kuliah', type: 'string' },
      { key: 'nama_tugas', label: 'Judul Penugasan', type: 'string' },
      { key: 'tanggal_kumpul', label: 'Tanggal Input', type: 'date' },
      { key: 'nilai', label: 'Skor Ujian (0-100)', type: 'number' },
      { key: 'status_kelulusan', label: 'Status Penilaian', type: 'status' },
      { key: 'feedback', label: 'Komentar Penguji', type: 'string' },
    ]
  },
  {
    id: 'aktivitas_log',
    name: 'tb_aktivitas_log (Audit System)',
    description: 'Sistem audit keamanan yang merekam aktivitas real-time akun di LMS, peran, dan alamat IP klien.',
    dateColumn: 'waktu_aktivitas',
    columns: [
      { key: 'id', label: 'ID Log', type: 'string' },
      { key: 'waktu_aktivitas', label: 'Stempel Waktu', type: 'date' },
      { key: 'nama_pengguna', label: 'Pengguna', type: 'string' },
      { key: 'peran', label: 'Peran Akun', type: 'status' },
      { key: 'tipe_aktivitas', label: 'Jenis Event', type: 'string' },
      { key: 'keterangan', label: 'Histori Log', type: 'string' },
      { key: 'alamat_ip', label: 'Alamat IP Pengakses', type: 'string' },
    ]
  }
];

// Seed generator to guarantee Indonesian high-quality contents
export const generateLMSDatabase = () => {
  const students: StudentRow[] = [
    { id: 'SISWA-101', nama: 'Ahmad Fauzi', email: 'ahmad.fauzi@ui.ac.id', tanggal_registrasi: '2026-01-12', status: 'Aktif', total_kursus: 4, terakhir_login: '2026-06-09 14:32', progress_belajar: 78 },
    { id: 'SISWA-102', nama: 'Siti Rahmawati', email: 'siti.rahma@itb.ac.id', tanggal_registrasi: '2026-01-25', status: 'Aktif', total_kursus: 5, terakhir_login: '2026-06-10 08:15', progress_belajar: 92 },
    { id: 'SISWA-103', nama: 'Rizky Pratama', email: 'rizky.prat@ugm.ac.id', tanggal_registrasi: '2026-02-04', status: 'Aktif', total_kursus: 3, terakhir_login: '2026-06-08 21:04', progress_belajar: 60 },
    { id: 'SISWA-104', nama: 'Indah Permata', email: 'indah.p@undip.ac.id', tanggal_registrasi: '2026-02-18', status: 'Skors', total_kursus: 2, terakhir_login: '2026-05-20 11:45', progress_belajar: 35 },
    { id: 'SISWA-105', nama: 'Budi Hermawan', email: 'budi.herm@its.ac.id', tanggal_registrasi: '2026-03-01', status: 'Aktif', total_kursus: 6, terakhir_login: '2026-06-10 07:44', progress_belajar: 85 },
    { id: 'SISWA-106', nama: 'Dewi Lestari', email: 'dewi.les@unpad.ac.id', tanggal_registrasi: '2026-03-05', status: 'Lulus', total_kursus: 5, terakhir_login: '2026-05-30 16:20', progress_belajar: 100 },
    { id: 'SISWA-107', nama: 'Muhammad Yusuf', email: 'yusuf.m@unair.ac.id', tanggal_registrasi: '2026-03-12', status: 'Aktif', total_kursus: 4, terakhir_login: '2026-06-09 18:30', progress_belajar: 52 },
    { id: 'SISWA-108', nama: 'Sri Wahyuni', email: 'sri.wahyuni@binus.ac.id', tanggal_registrasi: '2026-03-29', status: 'Aktif', total_kursus: 3, terakhir_login: '2026-06-10 09:01', progress_belajar: 74 },
    { id: 'SISWA-109', nama: 'Eko Prasetyo', email: 'eko.pras@unhas.ac.id', tanggal_registrasi: '2026-04-10', status: 'Aktif', total_kursus: 2, terakhir_login: '2026-06-05 13:12', progress_belajar: 40 },
    { id: 'SISWA-110', nama: 'Tri Utami', email: 'tri.utami@unsri.ac.id', tanggal_registrasi: '2026-04-15', status: 'Aktif', total_kursus: 5, terakhir_login: '2026-06-07 10:50', progress_belajar: 67 },
    { id: 'SISWA-111', nama: 'Adi Nugroho', email: 'addinug@telkom.ac.id', tanggal_registrasi: '2026-05-02', status: 'Aktif', total_kursus: 3, terakhir_login: '2026-06-09 16:45', progress_belajar: 45 },
    { id: 'SISWA-112', nama: 'Dian Sastro', email: 'diansastro@gmail.com', tanggal_registrasi: '2026-05-18', status: 'Aktif', total_kursus: 1, terakhir_login: '2026-06-09 23:14', progress_belajar: 15 },
    { id: 'SISWA-113', nama: 'Fajar Ramadhan', email: 'fajar.ram@outlook.com', tanggal_registrasi: '2026-05-24', status: 'Aktif', total_kursus: 4, terakhir_login: '2026-06-10 04:30', progress_belajar: 30 },
    { id: 'SISWA-114', nama: 'Larasati Putri', email: 'larasati.p@ugm.ac.id', tanggal_registrasi: '2026-06-01', status: 'Aktif', total_kursus: 2, terakhir_login: '2026-06-10 08:50', progress_belajar: 10 },
    { id: 'SISWA-115', nama: 'Hendra Saputra', email: 'hendra.sap@uii.ac.id', tanggal_registrasi: '2026-06-05', status: 'Aktif', total_kursus: 1, terakhir_login: '2026-06-08 11:22', progress_belajar: 5 },
  ];

  const instructors: InstructorRow[] = [
    { id: 'GURU-201', nama: 'Prof. Dr. Ir. Wahyu Wibowo', email: 'wahyu.wibowo@lms.ac.id', bidang: 'Teknologi Informasi', tanggal_bergabung: '2026-01-01', total_kursus: 3, status_kontrak: 'Tetap', rating: 4.9 },
    { id: 'GURU-202', nama: 'Dr. Eng. Kartika Sari', email: 'kartika.sari@lms.ac.id', bidang: 'Artificial Intelligence', tanggal_bergabung: '2026-01-10', total_kursus: 2, status_kontrak: 'Tetap', rating: 4.8 },
    { id: 'GURU-203', nama: 'Hendra Wijaya, M.Kom.', email: 'hendra.wijaya@lms.ac.id', bidang: 'Software Engineering', tanggal_bergabung: '2026-02-01', total_kursus: 4, status_kontrak: 'Kontrak', rating: 4.6 },
    { id: 'GURU-204', nama: 'Siti Maryam, M.Pd.', email: 'siti.maryam@lms.ac.id', bidang: 'Bahasa & Sastra Inggris', tanggal_bergabung: '2026-02-15', total_kursus: 2, status_kontrak: 'Tetap', rating: 4.7 },
    { id: 'GURU-205', nama: 'Roni Sinaga, S.T.', email: 'roni.sinaga@lms.ac.id', bidang: 'UI/UX Design', tanggal_bergabung: '2026-03-20', total_kursus: 3, status_kontrak: 'Eksternal', rating: 4.5 },
    { id: 'GURU-206', nama: 'Amelia Tan, B.Sc.', email: 'amelia.tan@lms.ac.id', bidang: 'Digital Marketing', tanggal_bergabung: '2026-04-12', total_kursus: 2, status_kontrak: 'Kontrak', rating: 4.4 },
    { id: 'GURU-207', nama: 'Dicky Chandra, M.B.A.', email: 'dicky.c@lms.ac.id', bidang: 'Manajemen Bisnis', tanggal_bergabung: '2026-05-01', total_kursus: 2, status_kontrak: 'Eksternal', rating: 4.6 }
  ];

  const courses: CourseRow[] = [
    { id: 'KURSUS-301', judul_kursus: 'Dasar Pemrograman Python', kategori: 'Teknologi', harga: 250000, tanggal_rilis: '2026-01-15', jumlah_siswa: 250, durasi_jam: 40, status: 'Rilis' },
    { id: 'KURSUS-302', judul_kursus: 'Pengembangan Web dengan React & Node.js', kategori: 'Teknologi', harga: 499000, tanggal_rilis: '2026-02-10', jumlah_siswa: 180, durasi_jam: 60, status: 'Rilis' },
    { id: 'KURSUS-303', judul_kursus: 'UI/UX Design Mobile App', kategori: 'Desain', harga: 350000, tanggal_rilis: '2026-03-01', jumlah_siswa: 140, durasi_jam: 30, status: 'Rilis' },
    { id: 'KURSUS-304', judul_kursus: 'Digital Marketing & Branding', kategori: 'Bisnis', harga: 200000, tanggal_rilis: '2026-03-25', jumlah_siswa: 95, durasi_jam: 25, status: 'Rilis' },
    { id: 'KURSUS-305', judul_kursus: 'Cyber Security Fundamentals', kategori: 'Teknologi', harga: 400000, tanggal_rilis: '2026-04-05', jumlah_siswa: 75, durasi_jam: 35, status: 'Rilis' },
    { id: 'KURSUS-306', judul_kursus: 'Manajemen Proyek Agile (Scrum)', kategori: 'Bisnis', harga: 300000, tanggal_rilis: '2026-05-12', jumlah_siswa: 45, durasi_jam: 20, status: 'Rilis' },
    { id: 'KURSUS-307', judul_kursus: 'Bahasa Inggris Bisnis Efektif', kategori: 'Bahasa', harga: 150000, tanggal_rilis: '2026-05-20', jumlah_siswa: 120, durasi_jam: 15, status: 'Rilis' },
    { id: 'KURSUS-308', judul_kursus: 'Pengantar Deep Learning dengan PyTorch', kategori: 'Teknologi', harga: 750000, tanggal_rilis: '2026-06-08', jumlah_siswa: 12, durasi_jam: 50, status: 'Draf' }
  ];

  const enrollments: EnrollmentRow[] = [
    // Jan
    { id: 'DAFTAR-401', siswa_id: 'SISWA-101', nama_siswa: 'Ahmad Fauzi', kursus_id: 'KURSUS-301', judul_kursus: 'Dasar Pemrograman Python', tanggal_daftar: '2026-01-16', biaya: 250000, status_pembayaran: 'Lunas', progress_selesai: 100 },
    { id: 'DAFTAR-402', siswa_id: 'SISWA-102', nama_siswa: 'Siti Rahmawati', kursus_id: 'KURSUS-301', judul_kursus: 'Dasar Pemrograman Python', tanggal_daftar: '2026-01-26', biaya: 250000, status_pembayaran: 'Lunas', progress_selesai: 100 },
    // Feb
    { id: 'DAFTAR-403', siswa_id: 'SISWA-102', nama_siswa: 'Siti Rahmawati', kursus_id: 'KURSUS-302', judul_kursus: 'Pengembangan Web dengan React & Node.js', tanggal_daftar: '2026-02-12', biaya: 499000, status_pembayaran: 'Lunas', progress_selesai: 88 },
    { id: 'DAFTAR-404', siswa_id: 'SISWA-103', nama_siswa: 'Rizky Pratama', kursus_id: 'KURSUS-302', judul_kursus: 'Pengembangan Web dengan React & Node.js', tanggal_daftar: '2026-02-15', biaya: 499000, status_pembayaran: 'Lunas', progress_selesai: 65 },
    { id: 'DAFTAR-405', siswa_id: 'SISWA-104', nama_siswa: 'Indah Permata', kursus_id: 'KURSUS-301', judul_kursus: 'Dasar Pemrograman Python', tanggal_daftar: '2026-02-20', biaya: 250000, status_pembayaran: 'Lunas', progress_selesai: 35 },
    // Mar
    { id: 'DAFTAR-406', siswa_id: 'SISWA-105', nama_siswa: 'Budi Hermawan', kursus_id: 'KURSUS-303', judul_kursus: 'UI/UX Design Mobile App', tanggal_daftar: '2026-03-02', biaya: 350000, status_pembayaran: 'Lunas', progress_selesai: 95 },
    { id: 'DAFTAR-407', siswa_id: 'SISWA-106', nama_siswa: 'Dewi Lestari', kursus_id: 'KURSUS-303', judul_kursus: 'UI/UX Design Mobile App', tanggal_daftar: '2026-03-06', biaya: 350000, status_pembayaran: 'Lunas', progress_selesai: 100 },
    { id: 'DAFTAR-408', siswa_id: 'SISWA-107', nama_siswa: 'Muhammad Yusuf', kursus_id: 'KURSUS-304', judul_kursus: 'Digital Marketing & Branding', tanggal_daftar: '2026-03-14', biaya: 200000, status_pembayaran: 'Pending', progress_selesai: 0 },
    { id: 'DAFTAR-409', siswa_id: 'SISWA-108', nama_siswa: 'Sri Wahyuni', kursus_id: 'KURSUS-304', judul_kursus: 'Digital Marketing & Branding', tanggal_daftar: '2026-04-02', biaya: 200000, status_pembayaran: 'Lunas', progress_selesai: 74 },
    // Apr
    { id: 'DAFTAR-410', siswa_id: 'SISWA-101', nama_siswa: 'Ahmad Fauzi', kursus_id: 'KURSUS-305', judul_kursus: 'Cyber Security Fundamentals', tanggal_daftar: '2026-04-10', biaya: 400000, status_pembayaran: 'Lunas', progress_selesai: 45 },
    { id: 'DAFTAR-411', siswa_id: 'SISWA-109', nama_siswa: 'Eko Prasetyo', kursus_id: 'KURSUS-301', judul_kursus: 'Dasar Pemrograman Python', tanggal_daftar: '2026-04-12', biaya: 250000, status_pembayaran: 'Lunas', progress_selesai: 40 },
    { id: 'DAFTAR-412', siswa_id: 'SISWA-110', nama_siswa: 'Tri Utami', kursus_id: 'KURSUS-305', judul_kursus: 'Cyber Security Fundamentals', tanggal_daftar: '2026-04-18', biaya: 400000, status_pembayaran: 'Batal', progress_selesai: 0 },
    // May
    { id: 'DAFTAR-413', siswa_id: 'SISWA-111', nama_siswa: 'Adi Nugroho', kursus_id: 'KURSUS-307', judul_kursus: 'Bahasa Inggris Bisnis Efektif', tanggal_daftar: '2026-05-04', biaya: 150000, status_pembayaran: 'Lunas', progress_selesai: 45 },
    { id: 'DAFTAR-414', siswa_id: 'SISWA-112', nama_siswa: 'Dian Sastro', kursus_id: 'KURSUS-306', judul_kursus: 'Manajemen Proyek Agile (Scrum)', tanggal_daftar: '2026-05-20', biaya: 300000, status_pembayaran: 'Lunas', progress_selesai: 15 },
    { id: 'DAFTAR-415', siswa_id: 'SISWA-113', nama_siswa: 'Fajar Ramadhan', kursus_id: 'KURSUS-307', judul_kursus: 'Bahasa Inggris Bisnis Efektif', tanggal_daftar: '2026-05-28', biaya: 150000, status_pembayaran: 'Lunas', progress_selesai: 30 },
    // Jun
    { id: 'DAFTAR-416', siswa_id: 'SISWA-114', nama_siswa: 'Larasati Putri', kursus_id: 'KURSUS-307', judul_kursus: 'Bahasa Inggris Bisnis Efektif', tanggal_daftar: '2026-06-02', biaya: 150000, status_pembayaran: 'Lunas', progress_selesai: 10 },
    { id: 'DAFTAR-417', siswa_id: 'SISWA-115', nama_siswa: 'Hendra Saputra', kursus_id: 'KURSUS-302', judul_kursus: 'Pengembangan Web dengan React & Node.js', tanggal_daftar: '2026-06-06', biaya: 499000, status_pembayaran: 'Pending', progress_selesai: 0 },
    { id: 'DAFTAR-418', siswa_id: 'SISWA-102', nama_siswa: 'Siti Rahmawati', kursus_id: 'KURSUS-307', judul_kursus: 'Bahasa Inggris Bisnis Efektif', tanggal_daftar: '2026-06-09', biaya: 150000, status_pembayaran: 'Lunas', progress_selesai: 100 }
  ];

  const grades: GradeRow[] = [
    { id: 'TUGAS-501', nama_siswa: 'Ahmad Fauzi', judul_kursus: 'Dasar Pemrograman Python', nama_tugas: 'Tugas Mandiri 1: Pembuatan Loop', tanggal_kumpul: '2026-01-22', nilai: 95, status_kelulusan: 'Lulus', feedback: 'Struktur kode sangat rapi dan efisien, penamaan variabel intuitif.' },
    { id: 'TUGAS-502', nama_siswa: 'Siti Rahmawati', judul_kursus: 'Dasar Pemrograman Python', nama_tugas: 'Tugas Mandiri 1: Pembuatan Loop', tanggal_kumpul: '2026-02-01', nilai: 100, status_kelulusan: 'Lulus', feedback: 'Luar biasa! Penyelesaian tugas sempurna dengan optimalisasi algoritma luar biasa.' },
    { id: 'TUGAS-503', nama_siswa: 'Rizky Pratama', judul_kursus: 'Pengembangan Web dengan React & Node.js', nama_tugas: 'Kuis Pertengahan: Konsep Virtual DOM', tanggal_kumpul: '2026-03-04', nilai: 78, status_kelulusan: 'Lulus', feedback: 'Bagus, pahami kembali perbedaan rendering server vs client.' },
    { id: 'TUGAS-504', nama_siswa: 'Indah Permata', judul_kursus: 'Dasar Pemrograman Python', nama_tugas: 'Tugas Mandiri 1: Pembuatan Loop', tanggal_kumpul: '2026-03-10', nilai: 55, status_kelulusan: 'Remedial', feedback: 'Algoritma loop masih infinite. Pelajari kembali kondisi batasan (boundary conditions).' },
    { id: 'TUGAS-505', nama_siswa: 'Budi Hermawan', judul_kursus: 'UI/UX Design Mobile App', nama_tugas: 'Proyek Akhir: Redesign LMS Mobile', tanggal_kumpul: '2026-03-24', nilai: 88, status_kelulusan: 'Lulus', feedback: 'Pemilihan warna dan hirarki tipografi sudah solid. Tambahkan micro-interaction.' },
    { id: 'TUGAS-506', nama_siswa: 'Dewi Lestari', judul_kursus: 'UI/UX Design Mobile App', nama_tugas: 'Proyek Akhir: Redesign LMS Mobile', tanggal_kumpul: '2026-04-02', nilai: 96, status_kelulusan: 'Lulus', feedback: 'Prototipe interaktif sangat detail. Wireframe komprehensif.' },
    { id: 'TUGAS-507', nama_siswa: 'Ahmad Fauzi', judul_kursus: 'Cyber Security Fundamentals', nama_tugas: 'Tugas Mandiri 2: Analisis Log Linux', tanggal_kumpul: '2026-04-20', nilai: 82, status_kelulusan: 'Lulus', feedback: 'Analisis serangan bruteforce sangat tepat.' },
    { id: 'TUGAS-508', nama_siswa: 'Eko Prasetyo', judul_kursus: 'Dasar Pemrograman Python', nama_tugas: 'Tugas Mandiri 1: Pembuatan Loop', tanggal_kumpul: '2026-05-02', nilai: 70, status_kelulusan: 'Lulus', feedback: 'Tugas diterima dengan beberapa koreksi format sintaksis.' },
    { id: 'TUGAS-509', nama_siswa: 'Sri Wahyuni', judul_kursus: 'Digital Marketing & Branding', nama_tugas: 'Studi Kasus: Copywriting Iklan', tanggal_kumpul: '2026-05-15', nilai: 45, status_kelulusan: 'Remedial', feedback: 'Output terlalu pendek dan kurang menargetkan persona audiens yang relevan.' },
    { id: 'TUGAS-510', nama_siswa: 'Adi Nugroho', judul_kursus: 'Bahasa Inggris Bisnis Efektif', nama_tugas: 'Tugas Mandiri 1: Penulisan Email Negosiasi', tanggal_kumpul: '2026-05-22', nilai: 80, status_kelulusan: 'Lulus', feedback: 'Bahasa formal digunakan dengan baik, penekanan poin negosiasi sudah jelas.' },
    { id: 'TUGAS-511', nama_siswa: 'Fajar Ramadhan', judul_kursus: 'Bahasa Inggris Bisnis Efektif', nama_tugas: 'Tugas Mandiri 1: Penulisan Email Negosiasi', tanggal_kumpul: '2026-06-05', nilai: 72, status_kelulusan: 'Lulus', feedback: 'Tata bahasa cukup baik, tingkatkan perbendaharaan istilah bisnis.' },
    { id: 'TUGAS-512', nama_siswa: 'Siti Rahmawati', judul_kursus: 'Bahasa Inggris Bisnis Efektif', nama_tugas: 'Tugas Mandiri 1: Penulisan Email Negosiasi', tanggal_kumpul: '2026-06-10', nilai: 98, status_kelulusan: 'Lulus', feedback: 'Sangat profesional. Penggunaan transisi kalimat persuasif yang luar biasa.' }
  ];

  const logs: ActivityLogRow[] = [
    { id: 'LOG-601', waktu_aktivitas: '2026-01-12 08:30:15', nama_pengguna: 'Ahmad Fauzi', peran: 'Siswa', tipe_aktivitas: 'Login Akun', keterangan: 'Berhasil masuk ke portal menggunakan autentikasi SSO.', alamat_ip: '192.168.1.15' },
    { id: 'LOG-602', waktu_aktivitas: '2026-01-15 10:00:00', nama_pengguna: 'Wahyu Wibowo', peran: 'Guru', tipe_aktivitas: 'Rilis Materi', keterangan: 'Melakukan penerbitan materi baru pada kelas Dasar Pemrograman Python.', alamat_ip: '112.199.3.4' },
    { id: 'LOG-603', waktu_aktivitas: '2026-02-12 11:24:50', nama_pengguna: 'Siti Rahmawati', peran: 'Siswa', tipe_aktivitas: 'Akses Pembelian', keterangan: 'Invoice pendaftaran kelas React & Node.js berhasil diterbitkan.', alamat_ip: '10.0.12.87' },
    { id: 'LOG-604', waktu_aktivitas: '2026-03-01 09:05:33', nama_pengguna: 'Roni Sinaga', peran: 'Guru', tipe_aktivitas: 'Modifikasi Silabus', keterangan: 'Memperbaharui link asset Figma di kelas UI/UX Design.', alamat_ip: '36.85.122.9' },
    { id: 'LOG-605', waktu_aktivitas: '2026-03-24 16:15:22', nama_pengguna: 'Budi Hermawan', peran: 'Siswa', tipe_aktivitas: 'Unggah Tugas', keterangan: 'Berhasil mengumpulkan file .fig untuk Tugas UI/UX Mobile.', alamat_ip: '192.168.1.20' },
    { id: 'LOG-606', waktu_aktivitas: '2026-04-10 13:00:10', nama_pengguna: 'Sistem Admin', peran: 'Admin', tipe_aktivitas: 'Backup Database', keterangan: 'Skema database harian tb_pendaftaran berhasil dikompresi dan diekspor.', alamat_ip: '127.0.0.1' },
    { id: 'LOG-607', waktu_aktivitas: '2026-05-18 23:10:05', nama_pengguna: 'Dian Sastro', peran: 'Siswa', tipe_aktivitas: 'Login Akun', keterangan: 'Melakukan login pertama kali setelah melakukan aktivasi email.', alamat_ip: '36.85.124.11' },
    { id: 'LOG-608', waktu_aktivitas: '2026-06-01 08:45:00', nama_pengguna: 'Larasati Putri', peran: 'Siswa', tipe_aktivitas: 'Akses Pembelian', keterangan: 'Melakukan checkout kelas Bahasa Inggris Bisnis.', alamat_ip: '10.0.12.44' },
    { id: 'LOG-609', waktu_aktivitas: '2026-06-08 14:02:11', nama_pengguna: 'Kartika Sari', peran: 'Guru', tipe_aktivitas: 'Rilis Materi', keterangan: 'Membuat kelas draf: Pengantar Deep Learning dengan PyTorch.', alamat_ip: '112.199.3.9' },
    { id: 'LOG-610', waktu_aktivitas: '2026-06-09 16:40:55', nama_pengguna: 'Wahyu Wibowo', peran: 'Guru', tipe_aktivitas: 'Komentar Nilai', keterangan: 'Memberikan feedback nilai kelulusan Tugas Mandiri 1 - Ahmad Fauzi.', alamat_ip: '112.199.3.4' },
    { id: 'LOG-611', waktu_aktivitas: '2026-06-10 08:50:00', nama_pengguna: 'Larasati Putri', peran: 'Siswa', tipe_aktivitas: 'Akses Belajar', keterangan: 'Menonton video silabus Bab 1: Introduction di modul Bahasa Inggris.', alamat_ip: '10.0.12.44' },
    { id: 'LOG-612', waktu_aktivitas: '2026-06-10 09:01:22', nama_pengguna: 'Sri Wahyuni', peran: 'Siswa', tipe_aktivitas: 'Login Akun', keterangan: 'Aktivitas masuk sesi belajar mandiri pagi.', alamat_ip: '192.168.1.30' }
  ];

  return {
    siswa: students,
    guru: instructors,
    kursus: courses,
    pendaftaran: enrollments,
    nilai_tugas: grades,
    aktivitas_log: logs
  };
};

// Filter records inside custom date ranges
export const filterDataByDateRange = (
  tableId: LMSDatabaseTable,
  allData: ReturnType<typeof generateLMSDatabase>,
  startDate: string,
  endDate: string,
  dateColumn: string
) => {
  const records = allData[tableId];
  if (!records || records.length === 0) return [];
  
  const start = new Date(startDate);
  start.setHours(0, 0, 0, 0);
  
  const end = new Date(endDate);
  end.setHours(23, 59, 59, 999);

  return records.filter((row: any) => {
    const rawDateStr = row[dateColumn];
    if (!rawDateStr) return true;
    
    // Some logs might have time inside string 'YYYY-MM-DD HH:mm:ss', split it for safe Date parsing
    const datePart = rawDateStr.includes(' ') ? rawDateStr.split(' ')[0] : rawDateStr;
    const rowDate = new Date(datePart);
    rowDate.setHours(12, 0, 0, 0); // avoid timezone shifts
    
    return rowDate >= start && rowDate <= end;
  });
};

// Downloader: Export to JSON Format
export const downloadJSON = (data: any[], fileName: string) => {
  const jsonStr = JSON.stringify(data, null, 2);
  const blob = new Blob([jsonStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const trigger = document.createElement('a');
  trigger.href = url;
  trigger.download = `${fileName}.json`;
  document.body.appendChild(trigger);
  trigger.click();
  document.body.removeChild(trigger);
};

// Downloader: Export to Excel XML Spreadsheet
export const downloadExcel = (data: any[], tableName: string, subtitle: string) => {
  if (!data || data.length === 0) {
    alert("Tidak ada data untuk diunduh!");
    return;
  }

  const columns = Object.keys(data[0]);
  
  // Build standard SpreadsheetML document representing a styled Excel sheet
  let xml = '<?xml version="1.0" encoding="utf-8"?>\n';
  xml += '<?mso-application progid="Excel.Sheet"?>\n';
  xml += '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"\n';
  xml += ' xmlns:o="urn:schemas-microsoft-com:office:office"\n';
  xml += ' xmlns:x="urn:schemas-microsoft-com:office:excel"\n';
  xml += ' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"\n';
  xml += ' xmlns:html="http://www.w3.org/TR/REC-html40">\n';
  
  // Custom Styles
  xml += ' <Styles>\n';
  xml += '  <Style ss:ID="Default">\n';
  xml += '   <Alignment ss:Vertical="Bottom"/>\n';
  xml += '   <Borders/>\n';
  xml += '   <Font ss:FontName="Segoe UI" ss:Size="11" ss:Color="#1F2937"/>\n';
  xml += '   <Interior/>\n';
  xml += '   <NumberFormat/>\n';
  xml += '   <Protection/>\n';
  xml += '  </Style>\n';
  
  xml += '  <Style ss:ID="MainHeader">\n';
  xml += '   <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>\n';
  xml += '   <Font ss:FontName="Segoe UI" ss:Size="16" ss:Bold="1" ss:Color="#1E3A8A"/>\n';
  xml += '  </Style>\n';

  xml += '  <Style ss:ID="SubHeader">\n';
  xml += '   <Alignment ss:Horizontal="Left" ss:Vertical="Center"/>\n';
  xml += '   <Font ss:FontName="Segoe UI" ss:Size="10" ss:Italic="1" ss:Color="#4B5563"/>\n';
  xml += '  </Style>\n';

  xml += '  <Style ss:ID="TableHeader">\n';
  xml += '   <Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>\n';
  xml += '   <Borders>\n';
  xml += '    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="2" ss:Color="#374151"/>\n';
  xml += '    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D1D5DB"/>\n';
  xml += '    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D1D5DB"/>\n';
  xml += '    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#D1D5DB"/>\n';
  xml += '   </Borders>\n';
  xml += '   <Font ss:FontName="Segoe UI" ss:Size="11" ss:Bold="1" ss:Color="#FFFFFF"/>\n';
  xml += '   <Interior ss:Color="#4F46E5" ss:Pattern="Solid"/>\n';
  xml += '  </Style>\n';

  xml += '  <Style ss:ID="TableCell">\n';
  xml += '   <Alignment ss:Vertical="Center"/>\n';
  xml += '   <Borders>\n';
  xml += '    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '   </Borders>\n';
  xml += '   <Font ss:FontName="Segoe UI" ss:Size="10"/>\n';
  xml += '  </Style>\n';

  xml += '  <Style ss:ID="TableCellNumber">\n';
  xml += '   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>\n';
  xml += '   <Borders>\n';
  xml += '    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '   </Borders>\n';
  xml += '   <Font ss:FontName="Segoe UI" ss:Size="10"/>\n';
  xml += '   <NumberFormat ss:Format="#,##0"/>\n';
  xml += '  </Style>\n';

  xml += '  <Style ss:ID="TableCellPercentage">\n';
  xml += '   <Alignment ss:Horizontal="Right" ss:Vertical="Center"/>\n';
  xml += '   <Borders>\n';
  xml += '    <Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '    <Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#E5E7EB"/>\n';
  xml += '   </Borders>\n';
  xml += '   <Font ss:FontName="Segoe UI" ss:Size="10"/>\n';
  xml += '   <NumberFormat ss:Format="0%"/>\n';
  xml += '  </Style>\n';
  xml += ' </Styles>\n';

  // Sheet
  xml += ` <Worksheet ss:Name="${tableName.substring(0, 30)}">\n`;
  xml += '  <Table>\n';
  
  // Calculate column widths
  columns.forEach(() => {
    xml += '   <Column ss:AutoFitWidth="1" ss:Width="120" />\n';
  });

  // Adding Title banner inside Sheet
  xml += '   <Row ss:Height="30">\n';
  xml += '    <Cell ss:MergeAcross="' + (columns.length - 1) + '" ss:StyleID="MainHeader">\n';
  xml += `     <Data ss:Type="String">LAPORAN DATA LMS: ${tableName.toUpperCase()}</Data>\n`;
  xml += '    </Cell>\n';
  xml += '   </Row>\n';

  xml += '   <Row ss:Height="20">\n';
  xml += '    <Cell ss:MergeAcross="' + (columns.length - 1) + '" ss:StyleID="SubHeader">\n';
  xml += `     <Data ss:Type="String">${subtitle} (${data.length} Rekord)</Data>\n`;
  xml += '    </Cell>\n';
  xml += '   </Row>\n';

  // Empty row separator
  xml += '   <Row ss:Height="10"><Cell ss:MergeAcross="' + (columns.length - 1) + '" /></Row>\n';

  // Table Headers
  xml += '   <Row ss:Height="24">\n';
  columns.forEach(col => {
    const formattedHeader = col.replace(/_/g, ' ').toUpperCase();
    xml += `    <Cell ss:StyleID="TableHeader"><Data ss:Type="String">${formattedHeader}</Data></Cell>\n`;
  });
  xml += '   </Row>\n';

  // Table Data
  data.forEach(row => {
    xml += '   <Row ss:Height="18">\n';
    columns.forEach(col => {
      const val = row[col];
      let cellType = 'String';
      let styleId = 'TableCell';
      let cleanVal = '';

      if (val !== null && val !== undefined) {
        if (typeof val === 'number') {
          cellType = 'Number';
          if (col.includes('progress') || col.includes('rate')) {
            // Percent or float rating
            if (col.includes('progress')) {
              cleanVal = String(val / 100);
              styleId = 'TableCellPercentage';
            } else {
              cleanVal = String(val);
              styleId = 'TableCellNumber';
            }
          } else {
            cleanVal = String(val);
            styleId = 'TableCellNumber';
          }
        } else {
          // Strings, Booleans, Dates
          cleanVal = String(val)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
        }
      }

      xml += `    <Cell ss:StyleID="${styleId}"><Data ss:Type="${cellType}">${cleanVal}</Data></Cell>\n`;
    });
    xml += '   </Row>\n';
  });

  xml += '  </Table>\n';
  xml += ' </Worksheet>\n';
  xml += '</Workbook>';

  const blob = new Blob([xml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const trigger = document.createElement('a');
  trigger.href = url;
  trigger.download = `LMS_Database_${tableName}_${new Date().toISOString().split('T')[0]}.xls`;
  document.body.appendChild(trigger);
  trigger.click();
  document.body.removeChild(trigger);
};
