import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Download, 
  ArrowUpDown, 
  ChevronLeft, 
  ChevronRight, 
  Braces, 
  FileSpreadsheet, 
  Layers,
  Database,
  HelpCircle,
  FileText
} from 'lucide-react';
import { TableDefinition, LMSDatabaseTable } from '../types';
import { downloadJSON, downloadExcel } from '../utils/db';

interface TablePreviewProps {
  tableDef: TableDefinition;
  data: any[];
  onTriggerToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function TablePreview({
  tableDef,
  data,
  onTriggerToast
}: TablePreviewProps) {
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [showSchema, setShowSchema] = useState(false);

  // Reset pagination when table or filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [tableDef.id, searchQuery]);

  // Handling full string matching across database row columns
  const filteredData = useMemo(() => {
    if (!searchQuery) return data;
    const lowerQuery = searchQuery.toLowerCase();
    
    return data.filter((row) => {
      return Object.values(row).some((val) => {
        if (val === null || val === undefined) return false;
        return String(val).toLowerCase().includes(lowerQuery);
      });
    });
  }, [data, searchQuery]);

  // Handle Sort config
  const sortedData = useMemo(() => {
    const sortableItems = [...filteredData];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        const valA = a[sortConfig.key];
        const valB = b[sortConfig.key];
        
        if (valA === undefined || valB === undefined) return 0;

        if (typeof valA === 'number' && typeof valB === 'number') {
          return sortConfig.direction === 'asc' ? valA - valB : valB - valA;
        }
        
        const strA = String(valA).toLowerCase();
        const strB = String(valB).toLowerCase();
        
        if (strA < strB) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (strA > strB) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [filteredData, sortConfig]);

  // Pagination calculations
  const totalPages = Math.ceil(sortedData.length / rowsPerPage) || 1;
  const paginatedData = useMemo(() => {
    const startIdx = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(startIdx, startIdx + rowsPerPage);
  }, [sortedData, currentPage, rowsPerPage]);

  // Sorting handler
  const requestSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
    onTriggerToast(`Tabel diurutkan berdasarkan kolom "${key}" (${direction.toUpperCase()})`, 'info');
  };

  // Rupiah formatting Indonesian
  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(val);
  };

  // Custom JSX Renderer for custom column templates
  const renderCellContent = (value: any, type: string, colKey: string) => {
    if (value === null || value === undefined) {
      return <span className="text-slate-400 italic font-mono">-</span>;
    }

    switch (type) {
      case 'currency':
        return <span className="font-semibold text-slate-900 font-mono">{formatRupiah(Number(value))}</span>;
      
      case 'percentage':
        const pct = Math.min(Math.max(Number(value), 0), 100);
        let barColor = 'bg-blue-600';
        let bgLight = 'bg-blue-50';
        if (pct >= 85) {
          barColor = 'bg-emerald-600';
          bgLight = 'bg-emerald-50';
        } else if (pct <= 40) {
          barColor = 'bg-rose-500';
          bgLight = 'bg-rose-50';
        }
        return (
          <div className="flex items-center gap-2.5 min-w-[124px]">
            <div className={`w-full ${bgLight} h-2 rounded-full overflow-hidden flex-1 border border-slate-100`}>
              <div className={`${barColor} h-full transition-all duration-500`} style={{ width: `${pct}%` }} />
            </div>
            <span className="text-xs font-bold text-slate-800 font-mono w-8 text-right">{pct}%</span>
          </div>
        );

      case 'status':
        const statusStr = String(value);
        let pillStyle = 'bg-slate-100 text-slate-800 border-slate-200';
        
        // Match status definitions across different tables
        if (['Aktif', 'Rilis', 'Lunas', 'Lulus', 'Tetap', 'Admin'].includes(statusStr)) {
          pillStyle = 'bg-emerald-50 text-emerald-800 border-emerald-200/60';
        } else if (['Skors', 'Batal', 'Remedial'].includes(statusStr)) {
          pillStyle = 'bg-rose-50 text-rose-800 border-rose-200/60';
        } else if (['Pending', 'Draf', 'Kontrak', 'Guru'].includes(statusStr)) {
          pillStyle = 'bg-amber-50 text-amber-800 border-amber-200/60';
        } else if (['Eksternal', 'Siswa'].includes(statusStr)) {
          pillStyle = 'bg-sky-50 text-sky-800 border-sky-300/60';
        }

        return (
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-bold border ${pillStyle}`}>
            <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-90" />
            {statusStr}
          </span>
        );

      case 'date':
        return <span className="font-mono text-xs text-slate-600 font-medium">{value}</span>;

      case 'number':
        // Check if rating
        if (colKey === 'rating') {
          return (
            <span className="font-mono font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
              ★ {Number(value).toFixed(1)}
            </span>
          );
        }
        return <span className="font-mono font-medium text-slate-800">{value}</span>;

      default:
        // Render emails, IDs or long texts with sensible layouts
        if (colKey === 'email') {
          return <span className="text-blue-600 hover:underline text-xs truncate max-w-[180px] block">{value}</span>;
        }
        if (colKey.endsWith('_id') || colKey === 'id') {
          return <code className="bg-slate-100 text-slate-700 px-1.5 py-0.5 rounded text-[10px] font-bold font-mono border border-slate-200/50">{value}</code>;
        }
        return <span className="text-slate-700 text-xs font-medium max-w-[240px] truncate block" title={String(value)}>{value}</span>;
    }
  };

  // Download actions handlers
  const handleDownloadJSON = () => {
    if (sortedData.length === 0) {
      onTriggerToast("Gagal mengunduh: rentang saringan tidak menghasilkan baris data apapun.", "error");
      return;
    }
    downloadJSON(sortedData, `LMS_${tableDef.id}`);
    onTriggerToast(`Berhasil mengunduh ${sortedData.length} baris data tb_${tableDef.id} dalam format JSON!`, 'success');
  };

  const handleDownloadExcel = () => {
    if (sortedData.length === 0) {
      onTriggerToast("Gagal mengunduh: rentang saringan tidak menghasilkan baris data apapun.", "error");
      return;
    }
    downloadExcel(sortedData, tableDef.name, tableDef.description);
    onTriggerToast(`Berhasil merender & mengunduh ${sortedData.length} baris data tb_${tableDef.id} dalam format spreadsheet Excel!`, 'success');
  };

  return (
    <div className="bg-white rounded-xl border border-slate-100 overflow-hidden flex flex-col h-full">
      {/* Header Panel with summary info and Action download buttons */}
      <div className="bg-white p-5 border-b border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Table summary title */}
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1 px-1.5 bg-slate-900 text-white rounded text-[9px] font-mono font-bold tracking-wider uppercase">SQL Table</span>
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                tb_{tableDef.id}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {tableDef.name} &mdash; {tableDef.description}
            </p>
          </div>

          {/* Download Buttons explicitly requested by user */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="download-excel-btn"
              onClick={handleDownloadExcel}
              className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-950 text-white font-semibold text-xs px-3.5 py-2 rounded cursor-pointer transition-colors shadow-xs"
              title="Unduh dalam format Spreadsheets Excel (.xls)"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Ekspor Excel</span>
            </button>
            
            <button
              id="download-json-btn"
              onClick={handleDownloadJSON}
              className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold text-xs px-3.5 py-2 rounded cursor-pointer transition-colors shadow-xs"
              title="Unduh dalam format JSON (.json)"
            >
              <Braces className="w-3.5 h-3.5 text-slate-500" />
              <span>Ekspor JSON</span>
            </button>
          </div>
        </div>

        {/* Search, Rows limit selection, and Schema Toggle bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-4 pt-4 border-t border-slate-100">
          
          {/* Search container */}
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              id="search-preview-rows"
              type="text"
              placeholder="Cari kata kunci pada baris..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs text-slate-800 bg-slate-50/50 border border-slate-200 rounded pl-9 pr-4 py-1.5 focus:outline-none focus:border-slate-800 transition-all font-medium"
            />
          </div>

          {/* Visual controls */}
          <div className="flex items-center justify-between sm:justify-end gap-3.5">
            
            {/* Table Schema metadata toggle */}
            <button
              id="toggle-schema-btn"
              onClick={() => {
                setShowSchema(!showSchema);
                onTriggerToast(showSchema ? "Menutup penjelajah skema" : "Membuka penjelajah skema data kolom", "info");
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold border transition-colors cursor-pointer ${
                showSchema
                  ? 'bg-slate-100 border-slate-300 text-slate-900'
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Layers className="w-3 h-3 text-slate-500" />
              <span>Struktur Kolom ({tableDef.columns.length})</span>
            </button>

            {/* Pagination Size dropdown selector */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <span>Baris:</span>
              <select
                id="select-rows-limit"
                value={rowsPerPage}
                onChange={(e) => {
                  setRowsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-white border border-slate-200 rounded px-1.5 py-0.5 font-semibold text-slate-800 text-xs focus:outline-none focus:border-slate-800 cursor-pointer"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
                <option value={50}>50</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Database Schema Visualizer (collapsible helper panel) - Pure aesthetic minimalism style */}
      {showSchema && (
        <div className="bg-slate-50 text-slate-800 p-4 border-b border-slate-200 transition-all">
          <div className="flex items-center gap-2 mb-2 text-slate-600">
            <Database className="w-3.5 h-3.5 text-slate-700" />
            <span className="text-[10px] font-bold tracking-wider font-mono">SKEMA SISTEM RELASIONAL DATA: tb_{tableDef.id}</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {tableDef.columns.map((col) => {
              // Guess database types based on type keys
              let dbType = 'VARCHAR(255)';
              if (col.type === 'number') dbType = 'INTEGER';
              if (col.type === 'currency') dbType = 'BIGINT';
              if (col.type === 'percentage') dbType = 'DECIMAL';
              if (col.type === 'date') dbType = 'TIMESTAMP';
              if (col.key === 'id') dbType = 'VARCHAR PRIMARY KEY';

              return (
                <div key={col.key} className="bg-white p-2.5 rounded border border-slate-200/60">
                  <div className="font-mono text-xs font-semibold text-slate-900 truncate">{col.key}</div>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mt-1">
                    <span className="font-mono text-[9px] text-slate-500">{dbType}</span>
                    <span className="opacity-75">({col.label})</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Tabular Container */}
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          {/* Column names headers */}
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50/50">
              {tableDef.columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => requestSort(col.key)}
                  className="px-6 py-3.5 text-[11px] font-bold text-slate-400 uppercase tracking-widest select-none hover:bg-slate-100/40 cursor-pointer group transition-colors"
                >
                  <div className="flex items-center gap-1.5">
                    <span>{col.label}</span>
                    <ArrowUpDown className="w-3 h-3 text-slate-400 opacity-60 group-hover:opacity-100 transition-opacity" />
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Table Data list rows */}
          <tbody className="divide-y divide-slate-50">
            {paginatedData.length > 0 ? (
              paginatedData.map((row, rowIdx) => (
                <tr 
                  key={row.id || rowIdx}
                  className="hover:bg-slate-50/40 transition-colors group"
                >
                  {tableDef.columns.map((col) => (
                    <td key={col.key} className="px-6 py-3 text-xs whitespace-nowrap align-middle">
                      {renderCellContent(row[col.key], col.type, col.key)}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={tableDef.columns.length} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center max-w-sm mx-auto">
                    <div className="p-2.5 bg-slate-50 text-slate-400 rounded-full mb-3 border border-slate-100">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                    <h4 className="font-semibold text-slate-800 text-xs uppercase tracking-wider">Tidak Ditemukan Baris</h4>
                    <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                      Kueri pencarian <span className="font-mono bg-slate-100 px-1 rounded">"{searchQuery}"</span> tidak cocok dengan rekaman tabel ini.
                    </p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer Navigation Paginations */}
      <div className="p-4 bg-slate-50/30 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Records counts summary */}
        <div className="text-[11px] text-slate-500 font-medium">
          Melihat <span className="text-slate-900 font-semibold">{Math.min(sortedData.length, (currentPage - 1) * rowsPerPage + 1)}-{Math.min(sortedData.length, currentPage * rowsPerPage)}</span> dari <span className="text-slate-900 font-semibold">{sortedData.length}</span> record tabel
          {data.length !== sortedData.length && (
            <span className="text-slate-800 bg-slate-100 border border-slate-200 text-[9px] px-1.5 py-0.5 rounded ml-1.5 font-bold uppercase">
              Tersaring
            </span>
          )}
        </div>

        {/* Buttons Controls */}
        <div className="flex items-center gap-1.5">
          <button
            id="page-prev-btn"
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-700">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              // Show limited pages if there are too many (e.g. max 5 pages)
              if (totalPages > 5 && Math.abs(page - currentPage) > 1 && page !== 1 && page !== totalPages) {
                if (page === 2 || page === totalPages - 1) {
                  return <span key={page} className="text-slate-400 px-1">...</span>;
                }
                return null;
              }
              
              return (
                <button
                  id={`page-btn-${page}`}
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-7 h-7 rounded text-center text-xs font-semibold transition-all cursor-pointer ${
                    currentPage === page
                      ? 'bg-slate-900 text-white'
                      : 'hover:bg-slate-50 border border-transparent hover:border-slate-200'
                  }`}
                >
                  {page}
                </button>
              );
            })}
          </div>

          <button
            id="page-next-btn"
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 border border-slate-200 rounded text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-transparent transition-colors cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
