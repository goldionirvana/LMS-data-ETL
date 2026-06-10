import { Calendar, RefreshCw, ChevronRight } from 'lucide-react';
import { DateRange } from '../types';

interface TimeFilterProps {
  dateRange: DateRange;
  onDateRangeChange: (range: DateRange) => void;
  dateColumnName: string;
}

export default function TimeFilter({
  dateRange,
  onDateRangeChange,
  dateColumnName
}: TimeFilterProps) {
  
  // Pivot date: June 10, 2026 (based on current runtime metadata)
  const REF_DATE = new Date('2026-06-10');

  const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };

  // Helper selectors for quick presets
  const handlePreset = (type: '7days' | '30days' | '90days' | 'year' | 'all') => {
    let start = new Date(REF_DATE);
    const end = new Date(REF_DATE);

    switch (type) {
      case '7days':
        start.setDate(REF_DATE.getDate() - 7);
        break;
      case '30days':
        start.setDate(REF_DATE.getDate() - 30);
        break;
      case '90days':
        start.setDate(REF_DATE.getDate() - 90);
        break;
      case 'year':
        start = new Date('2026-01-01');
        break;
      case 'all':
        start = new Date('2026-01-01');
        end.setMonth(11); // December
        end.setDate(31);
        break;
    }

    onDateRangeChange({
      startDate: formatDate(start),
      endDate: formatDate(end)
    });
  };

  const currentPresetName = () => {
    const { startDate, endDate } = dateRange;
    
    const d7 = formatDate(new Date(new Date(REF_DATE).setDate(REF_DATE.getDate() - 7)));
    const d30 = formatDate(new Date(new Date(REF_DATE).setDate(REF_DATE.getDate() - 30)));
    const d90 = formatDate(new Date(new Date(REF_DATE).setDate(REF_DATE.getDate() - 90)));
    const endRaw = formatDate(REF_DATE);

    if (startDate === d7 && endDate === endRaw) return 'last7';
    if (startDate === d30 && endDate === endRaw) return 'last30';
    if (startDate === d90 && endDate === endRaw) return 'last90';
    if (startDate === '2026-01-01' && endDate === endRaw) return 'yearToDate';
    if (startDate === '2026-01-01' && endDate === '2026-12-31') return 'allTime';
    return 'custom';
  };

  const activePreset = currentPresetName();

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left Side: Title and Column information info */}
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-slate-50 border border-slate-200/40 text-slate-800 rounded">
              <Calendar className="w-3.5 h-3.5" />
            </span>
            <h3 className="font-bold text-slate-900 uppercase tracking-wider text-xs">
              Saring Berdasarkan Periode Waktu
            </h3>
          </div>
          <p className="text-[11px] text-slate-500 mt-1">
            Penyaringan aktif menggunakan stempel waktu kolom: <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-slate-800 text-[10px] border border-slate-200/40">{dateColumnName}</code>
          </p>
        </div>

        {/* Right Side: Quick presets buttons */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-2 lg:block hidden">Presets:</span>
          <button
            id="preset-7days-btn"
            onClick={() => handlePreset('7days')}
            className={`text-xs px-3 py-1.5 rounded cursor-pointer font-semibold transition-all ${
              activePreset === 'last7'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            7 Hari
          </button>
          <button
            id="preset-30days-btn"
            onClick={() => handlePreset('30days')}
            className={`text-xs px-3 py-1.5 rounded cursor-pointer font-semibold transition-all ${
              activePreset === 'last30'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            30 Hari
          </button>
          <button
            id="preset-90days-btn"
            onClick={() => handlePreset('90days')}
            className={`text-xs px-3 py-1.5 rounded cursor-pointer font-semibold transition-all ${
              activePreset === 'last90'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            90 Hari
          </button>
          <button
            id="preset-year-btn"
            onClick={() => handlePreset('year')}
            className={`text-xs px-3 py-1.5 rounded cursor-pointer font-semibold transition-all ${
              activePreset === 'yearToDate'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            Tahun Ini
          </button>
          <button
            id="preset-all-btn"
            onClick={() => handlePreset('all')}
            className={`text-xs px-3 py-1.5 rounded cursor-pointer font-semibold transition-all ${
              activePreset === 'allTime'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            Semua
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-end gap-4 mt-4 pt-4 border-t border-slate-100">
        {/* Start Date */}
        <div>
          <label htmlFor="start-date-input" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Tanggal Mulai
          </label>
          <div className="relative">
            <input
              id="start-date-input"
              type="date"
              value={dateRange.startDate}
              onChange={(e) => onDateRangeChange({ ...dateRange, startDate: e.target.value })}
              className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded px-3 py-2 focus:outline-none focus:border-slate-800 transition-all font-medium"
            />
          </div>
        </div>

        {/* End Date */}
        <div>
          <label htmlFor="end-date-input" className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
            Tanggal Selesai
          </label>
          <div className="relative">
            <input
              id="end-date-input"
              type="date"
              value={dateRange.endDate}
              onChange={(e) => onDateRangeChange({ ...dateRange, endDate: e.target.value })}
              className="w-full text-xs text-slate-800 bg-white border border-slate-200 rounded px-3 py-2 focus:outline-none focus:border-slate-800 transition-all font-medium"
            />
          </div>
        </div>

        {/* Date readout / resetting */}
        <div className="flex items-center justify-between lg:justify-end gap-3 h-[42px] mt-2 md:col-span-2 lg:col-span-1">
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold text-slate-400">Rentang Aktif</div>
            <div className="text-xs font-semibold text-slate-700 mt-0.5 flex items-center gap-1">
              <span>{dateRange.startDate}</span>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span>{dateRange.endDate}</span>
            </div>
          </div>
          
          <button
            id="reset-filter-btn"
            onClick={() => handlePreset('all')}
            className="p-2 border border-slate-200 hover:bg-slate-50 text-slate-500 rounded transition-colors cursor-pointer"
            title="Reset Penyaringan Waktu"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
