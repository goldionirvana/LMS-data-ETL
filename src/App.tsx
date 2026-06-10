import { useState, useMemo } from 'react';
import { 
  Database, 
  HelpCircle, 
  GraduationCap, 
  BookOpen, 
  ShieldCheck, 
  DollarSign, 
  TrendingUp, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { generateLMSDatabase, lmsTables, filterDataByDateRange } from './utils/db';
import { LMSDatabaseTable, DateRange } from './types';
import TableSelector from './components/TableSelector';
import TimeFilter from './components/TimeFilter';
import TablePreview from './components/TablePreview';
import ToastContainer, { ToastMessage } from './components/Toast';

export default function App() {
  // Generate high-fidelity Indonesian static seed dataset
  const dbData = useMemo(() => generateLMSDatabase(), []);

  // Selected database table (defaults to students table: 'siswa')
  const [selectedTable, setSelectedTable] = useState<LMSDatabaseTable>('siswa');

  // Custom date range, defaults to current YTD (2026-01-01 to 2026-06-10)
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: '2026-01-01',
    endDate: '2026-06-10'
  });

  // State array for UI toast alerts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Function to trigger a toast message
  const triggerToast = (text: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, text, type }]);
    
    // Automatically dismiss after 4 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const handleDismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Find the selected table schema definition metadata
  const currentTableDef = useMemo(() => {
    return lmsTables.find((t) => t.id === selectedTable) || lmsTables[0];
  }, [selectedTable]);

  // Compute dynamic filtered dataset for every table
  const filteredDataMap = useMemo(() => {
    const map: Record<LMSDatabaseTable, any[]> = {
      siswa: [],
      guru: [],
      kursus: [],
      pendaftaran: [],
      nilai_tugas: [],
      aktivitas_log: []
    };

    lmsTables.forEach((table) => {
      map[table.id] = filterDataByDateRange(
        table.id,
        dbData,
        dateRange.startDate,
        dateRange.endDate,
        table.dateColumn
      );
    });

    return map;
  }, [dbData, dateRange]);

  // Current active data preview set
  const currentFilteredData = useMemo(() => {
    return filteredDataMap[selectedTable];
  }, [filteredDataMap, selectedTable]);

  // General counts maps
  const allDataCounts = useMemo(() => {
    return {
      siswa: dbData.siswa.length,
      guru: dbData.guru.length,
      kursus: dbData.kursus.length,
      pendaftaran: dbData.pendaftaran.length,
      nilai_tugas: dbData.nilai_tugas.length,
      aktivitas_log: dbData.aktivitas_log.length
    };
  }, [dbData]);

  const filteredCounts = useMemo(() => {
    return {
      siswa: filteredDataMap.siswa.length,
      guru: filteredDataMap.guru.length,
      kursus: filteredDataMap.kursus.length,
      pendaftaran: filteredDataMap.pendaftaran.length,
      nilai_tugas: filteredDataMap.nilai_tugas.length,
      aktivitas_log: filteredDataMap.aktivitas_log.length
    };
  }, [filteredDataMap]);

  // Summary widgets metrics calculations
  const summaryMetrics = useMemo(() => {
    // 1. Calculate active student count in dataset
    const activeStudents = filteredDataMap.siswa.filter(s => s.status === 'Aktif').length;
    
    // 2. Class count
    const releasedCourses = filteredDataMap.kursus.filter(c => c.status === 'Rilis').length;

    // 3. Accumulated revenue
    const totalRevenue = filteredDataMap.pendaftaran
      .filter((e) => e.status_pembayaran === 'Lunas')
      .reduce((sum, e) => sum + e.biaya, 0);

    // 4. Submission grades counts
    const totalGraduated = filteredDataMap.nilai_tugas.filter(g => g.status_kelulusan === 'Lulus').length;

    return {
      activeStudents,
      releasedCourses,
      totalRevenue,
      totalGraduated
    };
  }, [filteredDataMap]);

  // Format currency
  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col antialiased">
      
      {/* Sleek Minimalist Navigation Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            {/* Minimal Brand & Navigation Links */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2.5">
                <div id="app-logo-bg" className="w-8 h-8 bg-slate-900 text-white rounded flex items-center justify-center font-bold text-xs italic tracking-tight">
                  LMS
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold tracking-tight text-slate-900 text-base">
                      LMS Database Hub
                    </span>
                    <span className="inline-flex items-center px-1.5 py-0.5 bg-slate-50 border border-slate-200 text-slate-600 text-[9px] font-bold uppercase tracking-wider rounded">
                      Console
                    </span>
                  </div>
                </div>
              </div>

              <div className="hidden md:block h-4 w-[1px] bg-slate-200"></div>

              <div className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-400">
                <span className="text-slate-900 border-b border-slate-900 pb-0.5">Database Preview</span>
                <span className="hover:text-slate-800 cursor-pointer transition-colors" onClick={() => triggerToast('Fitur Analisis Kursus aktif dalam dasbor utama', 'info')}>Kursus</span>
                <span className="hover:text-slate-800 cursor-pointer transition-colors" onClick={() => triggerToast('Laporan siswa diperbarui secara langsung', 'info')}>Siswa</span>
                <span className="hover:text-slate-800 cursor-pointer transition-colors" onClick={() => triggerToast('Pengaturan ekspor didukung otomatis', 'info')}>Pengaturan</span>
              </div>
            </div>

            {/* User Profile Mockup & System Time */}
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400">Sarah Jenkins</p>
                <p className="text-xs font-medium text-slate-500">Administrator Portal</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-[11px] text-slate-600" title="Sarah Jenkins - Admin">
                SJ
              </div>
              <div className="h-4 w-[1px] bg-slate-200"></div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-medium text-slate-400 bg-slate-50 px-2 py-1 rounded border border-slate-200/40">
                  UTC 2026-06-10 09:06
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-slate-900 animate-pulse" title="Sesi Terhubung" />
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Main Core Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">

        {/* Dynamic Minimalist statistics cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1: Students */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 hover:border-slate-300 transition-colors flex items-center justify-between group">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Siswa Aktif
              </span>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 block mt-1">
                {summaryMetrics.activeStudents}
              </span>
              <span className="text-[10px] text-slate-500 mt-2 font-medium block">
                dari {dbData.siswa.filter(s => s.status === 'Aktif').length} siswa terdaftar
              </span>
            </div>
            <div className="p-2.5 bg-slate-50 text-slate-600 rounded border border-slate-100">
              <GraduationCap className="w-4.5 h-4.5" />
            </div>
          </div>

          {/* Card 2: Courses */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 hover:border-slate-300 transition-colors flex items-center justify-between group">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Rilis Silabus
              </span>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 block mt-1">
                {summaryMetrics.releasedCourses}
              </span>
              <span className="text-[10px] text-slate-500 mt-2 font-medium block">
                {filteredCounts.kursus} kursus tersaring
              </span>
            </div>
            <div className="p-2.5 bg-slate-50 text-slate-600 rounded border border-slate-100">
              <BookOpen className="w-4.5 h-4.5" />
            </div>
          </div>

          {/* Card 3: Revenue */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 hover:border-slate-300 transition-colors flex items-center justify-between group">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Total Penerimaan
              </span>
              <span className="text-lg sm:text-xl font-mono font-bold text-slate-950 block mt-1 truncate">
                {formatRupiah(summaryMetrics.totalRevenue)}
              </span>
              <span className="text-[10px] text-slate-500 mt-2 font-medium block">
                Total kotor: {formatRupiah(dbData.pendaftaran.reduce((s, e) => s + e.biaya, 0))}
              </span>
            </div>
            <div className="p-2.5 bg-slate-50 text-slate-600 rounded border border-slate-100">
              <DollarSign className="w-4.5 h-4.5" />
            </div>
          </div>

          {/* Card 4: Submissions passes */}
          <div className="bg-white p-5 rounded-xl border border-slate-100 hover:border-slate-300 transition-colors flex items-center justify-between group">
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Ujian Lulus
              </span>
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-slate-950 block mt-1">
                {summaryMetrics.totalGraduated}
              </span>
              <span className="text-[10px] text-slate-500 mt-2 font-medium block">
                {filteredCounts.nilai_tugas} dikumpulkan
              </span>
            </div>
            <div className="p-2.5 bg-slate-50 text-slate-600 rounded border border-slate-100">
              <ShieldCheck className="w-4.5 h-4.5" />
            </div>
          </div>

        </div>

        {/* Time range date filters card */}
        <TimeFilter
          dateRange={dateRange}
          onDateRangeChange={(range) => {
            setDateRange(range);
            triggerToast(`Rentang data diperbarui: ${range.startDate} s.d. ${range.endDate}`, 'success');
          }}
          dateColumnName={currentTableDef.dateColumn}
        />

        {/* Double Column Panel: Left Sidebar Table Selector, Right Database visual preview list */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Table list selection sidebar */}
          <div className="lg:col-span-4 h-full">
            <TableSelector
              tables={lmsTables}
              selectedTable={selectedTable}
              onSelectTable={(id) => {
                setSelectedTable(id);
                triggerToast(`Membuka tabel database: tb_${id}`, 'info');
              }}
              allDataCounts={allDataCounts}
              filteredCounts={filteredCounts}
            />
          </div>

          {/* Table database grid render */}
          <div className="lg:col-span-8 flex flex-col h-full">
            <TablePreview
              tableDef={currentTableDef}
              data={currentFilteredData}
              onTriggerToast={triggerToast}
            />
          </div>

        </div>

        {/* Technical help section / export directives guide */}
        <div className="bg-slate-50 hover:bg-slate-100/80 transition-colors rounded-xl p-5 border border-slate-100 flex flex-col md:flex-row items-start gap-4">
          <div className="p-2 bg-white text-slate-700 border border-slate-200/65 rounded flex items-center justify-center shrink-0">
            <HelpCircle className="w-4 h-4 text-slate-800" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
              Panduan Sinkronisasi & Ekspor
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              Utilitas administrasi ini memproses data secara langsung di sisi browser. Fitur <span className="font-bold text-slate-800">Unduh Excel</span> menghasilkan file tipe SpreadsheetML (<code className="font-mono bg-white text-[10px] border border-slate-200 px-1 py-0.5 rounded">.xls</code>) yang terformat rapi dan siap dibuka di program Office. Tombol <span className="font-bold text-slate-800">Unduh JSON</span> mengekspor file standar berstruktur rapi (<code className="font-mono bg-white text-[10px] border border-slate-200 px-1 py-0.5 rounded">.json</code>) siap integrasi ke API eksternal.
            </p>
          </div>
        </div>

      </main>

      {/* Footer copyright */}
      <footer className="mt-auto py-5 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            &copy; 2026 <strong className="text-slate-600">LMS Database Console</strong>. Developed under Minimalist Guidelines.
          </div>
          <div className="flex items-center justify-center sm:justify-end gap-1 font-mono">
            <span>Server Shell:</span>
            <span className="bg-slate-50 p-1 px-1.5 rounded text-slate-500 font-semibold border border-slate-100">v4.14-LTS</span>
          </div>
        </div>
      </footer>

      {/* Floating toast notification module */}
      <ToastContainer toasts={toasts} onDismiss={handleDismissToast} />

    </div>
  );
}
