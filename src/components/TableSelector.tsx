import { TableDefinition, LMSDatabaseTable } from '../types';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  ReceiptText, 
  ClipboardCheck, 
  Database,
  History
} from 'lucide-react';

interface TableSelectorProps {
  tables: TableDefinition[];
  selectedTable: LMSDatabaseTable;
  onSelectTable: (id: LMSDatabaseTable) => void;
  allDataCounts: Record<LMSDatabaseTable, number>;
  filteredCounts: Record<LMSDatabaseTable, number>;
}

export default function TableSelector({
  tables,
  selectedTable,
  onSelectTable,
  allDataCounts,
  filteredCounts
}: TableSelectorProps) {
  
  // Custom icons mapping for each table
  const getTableIcon = (tableId: LMSDatabaseTable, className: string) => {
    switch (tableId) {
      case 'siswa':
        return <Users className={className} />;
      case 'guru':
        return <GraduationCap className={className} />;
      case 'kursus':
        return <BookOpen className={className} />;
      case 'pendaftaran':
        return <ReceiptText className={className} />;
      case 'nilai_tugas':
        return <ClipboardCheck className={className} />;
      case 'aktivitas_log':
        return <History className={className} />;
      default:
        return <Database className={className} />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 p-5 flex flex-col h-full">
      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-100">
        <Database className="w-4 h-4 text-slate-800" />
        <h2 className="font-bold text-slate-900 uppercase tracking-wider text-xs">
          Daftar Tabel Database
        </h2>
      </div>
      
      <p className="text-xs text-slate-500 mb-4 leading-relaxed">
        Pilih tabel database di bawah ini untuk meninjau record data, menyaring stempel waktu, dan mengunduh berkas laporan.
      </p>

      <div className="space-y-2.5 flex-1 overflow-y-auto pr-1 max-h-[460px] md:max-h-full">
        {tables.map((table) => {
          const isSelected = selectedTable === table.id;
          const totalRecords = allDataCounts[table.id];
          const filteredRecords = filteredCounts[table.id];
          const hasFilterActive = filteredRecords !== totalRecords;

          return (
            <button
              id={`table-select-btn-${table.id}`}
              key={table.id}
              onClick={() => onSelectTable(table.id)}
              className={`w-full text-left p-3.5 rounded-lg border transition-all duration-200 flex items-start gap-3 group relative cursor-pointer ${
                isSelected
                  ? 'bg-slate-50 border-slate-900 shadow-xs'
                  : 'bg-white border-slate-100 hover:bg-slate-50/50 hover:border-slate-200'
              }`}
            >
              <div 
                className={`mt-0.5 p-2 rounded transition-colors ${
                  isSelected
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-50 text-slate-600 group-hover:bg-slate-100 group-hover:text-slate-700'
                }`}
              >
                {getTableIcon(table.id, "w-3.5 h-3.5")}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span 
                    className={`font-semibold text-xs tracking-tight truncate ${
                      isSelected ? 'text-slate-950' : 'text-slate-700'
                    }`}
                  >
                    {table.name}
                  </span>
                  
                  {/* Badge for indicators */}
                  <span 
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded-sm ${
                      isSelected
                        ? 'bg-slate-200 text-slate-800'
                        : 'bg-slate-50 text-slate-500 border border-slate-200/50'
                    }`}
                  >
                    {hasFilterActive ? `${filteredRecords}/${totalRecords}` : totalRecords}
                  </span>
                </div>
                
                <p 
                  className={`text-[11px] mt-1 leading-normal line-clamp-2 ${
                    isSelected ? 'text-slate-600' : 'text-slate-500'
                  }`}
                >
                  {table.description}
                </p>
                
                {hasFilterActive && (
                  <span className="inline-flex items-center text-[9px] mt-1.5 font-semibold px-1.5 bg-slate-950 text-white rounded">
                    Tersaring Waktu
                  </span>
                )}
              </div>

              {/* Selection Indicator bar */}
              {isSelected && (
                <div className="absolute left-0 top-1/4 bottom-1/4 w-0.5 bg-slate-900 rounded-r" />
              )}
            </button>
          );
        })}
      </div>
      
      <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 font-mono">
        <span>SCHEMA: rel_lms_db</span>
        <span className="px-1.5 py-0.5 bg-slate-50 text-slate-500 rounded font-semibold border border-slate-200/40">
          SQL Standard
        </span>
      </div>
    </div>
  );
}
