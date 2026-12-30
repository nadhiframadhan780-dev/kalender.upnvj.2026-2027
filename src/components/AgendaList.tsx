import React, { useRef, useEffect, useState } from 'react';
import { 
  AcademicEvent, 
  getCategoryInfo, 
  EventCategory,
  MONTHS_DATA
} from '../data/calendarData';
import { 
  Search, 
  Calendar as CalendarIcon, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  GraduationCap,
  ShieldAlert,
  Award,
  Users,
  ChevronDown,
  ChevronUp,
  SlidersHorizontal,
  Layers,
  CalendarDays
} from 'lucide-react';

interface AgendaListProps {
  events: AcademicEvent[];
  selectedSemester: 'ganjil' | 'genap' | 'all';
  activeCategory: EventCategory | 'all';
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  highlightedEventId: string | null;
  onSelectEvent: (event: AcademicEvent) => void;
  activeMonthIndex?: number | null;
}

export const AgendaList: React.FC<AgendaListProps> = ({
  events,
  selectedSemester,
  activeCategory,
  searchQuery,
  setSearchQuery,
  highlightedEventId,
  onSelectEvent,
  activeMonthIndex = 0,
}) => {
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // View preferences
  const [scope, setScope] = useState<'month' | 'all'>('month'); // default to 'month' for instant tidy look!
  const [typeFilter, setTypeFilter] = useState<'all' | 'akademik' | 'penjaminan_mutu' | 'libur' | 'maba'>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  // Sections collapse state
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (section: string) => {
    setCollapsedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleExpandItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedIds(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Auto-scroll and auto-expand when highlightedEventId changes
  useEffect(() => {
    if (highlightedEventId) {
      setExpandedIds(prev => ({ ...prev, [highlightedEventId]: true }));
      if (itemRefs.current[highlightedEventId]) {
        itemRefs.current[highlightedEventId]?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }
    }
  }, [highlightedEventId]);

  const activeMonthName = activeMonthIndex !== null && MONTHS_DATA[activeMonthIndex]
    ? MONTHS_DATA[activeMonthIndex].name
    : 'Bulan Ini';

  // Filter events
  const filteredEvents = events.filter((evt) => {
    // Scope filter (Month vs All)
    if (scope === 'month' && activeMonthIndex !== null) {
      if (evt.monthIndex !== activeMonthIndex && evt.category !== 'maba') {
        return false;
      }
    }

    // Semester filter
    if (scope === 'all' && selectedSemester !== 'all') {
      if (evt.semester !== 'both' && evt.semester !== selectedSemester) {
        return false;
      }
    }

    // Type filter tab
    if (typeFilter !== 'all') {
      if (evt.type !== typeFilter) {
        return false;
      }
    }

    // Category filter from top legend
    if (activeCategory !== 'all') {
      if (evt.category !== activeCategory) {
        return false;
      }
    }

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = evt.title.toLowerCase().includes(q);
      const matchDesc = evt.description.toLowerCase().includes(q);
      const matchDate = evt.dateStr.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchDate) return false;
    }

    return true;
  });

  // Group filtered events
  const akademikEvents = filteredEvents.filter(e => e.type === 'akademik');
  const mutuEvents = filteredEvents.filter(e => e.type === 'penjaminan_mutu');
  const liburEvents = filteredEvents.filter(e => e.type === 'libur');
  const mabaEvents = filteredEvents.filter(e => e.type === 'maba');

  const createGoogleCalendarLink = (evt: AcademicEvent) => {
    const title = encodeURIComponent(evt.title + ' - UPNVJ');
    const details = encodeURIComponent(`${evt.description}\n\nResmi SK Rektor UPN "Veteran" Jakarta No. 919/UN61/HK.03.01/2026`);
    const location = encodeURIComponent('UPN "Veteran" Jakarta, Kampus Bela Negara');
    const start = evt.startDate.replace(/-/g, '');
    const [y, m, d] = evt.endDate.split('-').map(Number);
    const endObj = new Date(Date.UTC(y, m - 1, d + 1));
    const end = `${endObj.getUTCFullYear()}${String(endObj.getUTCMonth() + 1).padStart(2, '0')}${String(endObj.getUTCDate()).padStart(2, '0')}`;
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${start}/${end}&details=${details}&location=${location}`;
  };

  const renderCompactEventRow = (evt: AcademicEvent) => {
    const cat = getCategoryInfo(evt?.category);
    const isSelected = highlightedEventId === evt.id;
    const isExpanded = Boolean(expandedIds[evt.id] || isSelected);

    return (
      <div
        key={evt.id}
        ref={(el) => { itemRefs.current[evt.id] = el; }}
        onClick={() => onSelectEvent(evt)}
        className={`rounded-xl border transition-all cursor-pointer overflow-hidden ${
          isSelected
            ? 'bg-amber-50/90 border-amber-400 ring-2 ring-amber-400/40 shadow-xs'
            : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50/70'
        }`}
      >
        {/* Main compact row */}
        <div className="p-2.5 sm:p-3 flex items-start justify-between gap-2">
          <div className="flex items-start gap-2.5 min-w-0 flex-1">
            {/* Category indicator dot / badge */}
            <span 
              className={`w-2.5 h-2.5 rounded-full mt-1 flex-shrink-0 ${cat?.dotColor || 'bg-emerald-500'}`}
              title={cat?.name || 'Kategori'}
            ></span>

            <div className="min-w-0 flex-1">
              <div className="flex items-center flex-wrap gap-1.5 mb-0.5">
                <span className="text-[11px] font-extrabold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                  {evt.dateStr}
                </span>
                <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded ${cat?.bgClass || 'bg-slate-100'} ${cat?.textClass || 'text-slate-800'} border ${cat?.borderClass || 'border-slate-300'}`}>
                  {cat?.badgeLabel || 'Agenda'}
                </span>
                {evt.isImportantDeadline && (
                  <span className="text-[10px] font-black text-rose-700 bg-rose-50 px-1.5 py-0.2 rounded border border-rose-200 flex items-center gap-0.5">
                    <AlertTriangle className="w-2.5 h-2.5 text-rose-600" />
                    Tenggat
                  </span>
                )}
              </div>

              <h4 className={`text-xs sm:text-[13px] font-bold leading-tight ${isSelected ? 'text-amber-950 font-black' : 'text-slate-900'} truncate`}>
                {evt.title}
              </h4>
            </div>
          </div>

          {/* Toggle expand button */}
          <button
            type="button"
            onClick={(e) => toggleExpandItem(evt.id, e)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors flex-shrink-0"
            title={isExpanded ? 'Sembunyikan detail' : 'Lihat detail lengkap'}
          >
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 text-emerald-700" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </button>
        </div>

        {/* Collapsible detail panel */}
        {isExpanded && (
          <div className="px-3 pb-3 pt-1 border-t border-slate-100 text-xs bg-slate-50/50">
            <p className="text-slate-600 text-xs leading-relaxed">
              {evt.description}
            </p>

            <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{isSelected ? 'Disorot di Kalender' : 'Klik kartu untuk sorot'}</span>
              </span>

              <a
                href={createGoogleCalendarLink(evt)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="text-[11px] font-bold text-slate-600 hover:text-emerald-700 flex items-center gap-1 hover:underline"
                title="Tambahkan agenda ini ke Google Calendar"
              >
                <span>+ Google Cal</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex flex-col h-full shadow-xs">
      
      {/* Header & Scope Switcher */}
      <div className="mb-3">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div>
            <h3 className="font-black text-sm sm:text-base text-slate-900 tracking-tight flex items-center gap-2">
              <span>Penjelasan & Rincian Agenda</span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                {filteredEvents.length} Agenda
              </span>
            </h3>
            <p className="text-[11px] text-slate-500">
              Tersinkronisasi langsung dengan tanggal di kalender
            </p>
          </div>
        </div>

        {/* Scope Pill Toggle: Bulan Aktif vs Semua Agenda */}
        <div className="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl mb-2.5 text-xs font-bold">
          <button
            onClick={() => setScope('month')}
            className={`py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              scope === 'month'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5" />
            <span className="truncate">Bulan {activeMonthName.split(' ')[0]}</span>
          </button>
          <button
            onClick={() => setScope('all')}
            className={`py-1.5 px-2 rounded-lg transition-all flex items-center justify-center gap-1.5 ${
              scope === 'all'
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Semua Agenda (37)</span>
          </button>
        </div>

        {/* Type Filter Pills (Akademik, Mutu, Libur, Maba) */}
        <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar text-[11px] font-semibold">
          <button
            onClick={() => setTypeFilter('all')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex-shrink-0 ${
              typeFilter === 'all'
                ? 'bg-slate-800 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setTypeFilter('akademik')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex-shrink-0 flex items-center gap-1 ${
              typeFilter === 'akademik'
                ? 'bg-emerald-700 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <GraduationCap className="w-3 h-3" />
            <span>Akademik</span>
          </button>
          <button
            onClick={() => setTypeFilter('penjaminan_mutu')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex-shrink-0 flex items-center gap-1 ${
              typeFilter === 'penjaminan_mutu'
                ? 'bg-teal-700 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Award className="w-3 h-3" />
            <span>Mutu</span>
          </button>
          <button
            onClick={() => setTypeFilter('libur')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex-shrink-0 flex items-center gap-1 ${
              typeFilter === 'libur'
                ? 'bg-rose-700 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <ShieldAlert className="w-3 h-3" />
            <span>Libur</span>
          </button>
          <button
            onClick={() => setTypeFilter('maba')}
            className={`px-2.5 py-1 rounded-lg transition-colors flex-shrink-0 flex items-center gap-1 ${
              typeFilter === 'maba'
                ? 'bg-indigo-700 text-white font-bold'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <Users className="w-3 h-3" />
            <span>Maba</span>
          </button>
        </div>

        {/* Compact Search Input */}
        <div className="relative mt-2">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kata kunci (KRS, UTS, UKT, Wisuda)..."
            className="w-full pl-8 pr-7 py-1.5 bg-slate-50 text-xs text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 placeholder-slate-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 font-bold"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Events List Container (Clean compact scroll) */}
      <div className="space-y-4 flex-1 overflow-y-auto pr-1">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-8 bg-slate-50 rounded-2xl border border-dashed border-slate-300 p-4">
            <p className="text-xs font-bold text-slate-700">Tidak ada agenda pada filter ini</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Klik tab <strong>"Semua Agenda"</strong> di atas atau reset pencarian.
            </p>
          </div>
        ) : (
          <>
            {/* 1. Kegiatan Akademik */}
            {akademikEvents.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('akademik')}
                  className="w-full flex items-center justify-between py-1 px-1.5 mb-1.5 rounded-lg hover:bg-slate-100 text-left transition-colors border-b border-emerald-100"
                >
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-emerald-700" />
                    <span className="text-xs font-black uppercase tracking-wider text-emerald-950">
                      Kegiatan Akademik ({akademikEvents.length})
                    </span>
                  </div>
                  {collapsedSections['akademik'] ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
                {!collapsedSections['akademik'] && (
                  <div className="space-y-1.5">
                    {akademikEvents.map(renderCompactEventRow)}
                  </div>
                )}
              </div>
            )}

            {/* 2. Kegiatan Penjaminan Mutu */}
            {mutuEvents.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('mutu')}
                  className="w-full flex items-center justify-between py-1 px-1.5 mb-1.5 rounded-lg hover:bg-slate-100 text-left transition-colors border-b border-teal-100"
                >
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-teal-700" />
                    <span className="text-xs font-black uppercase tracking-wider text-teal-950">
                      Penjaminan Mutu ({mutuEvents.length})
                    </span>
                  </div>
                  {collapsedSections['mutu'] ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
                {!collapsedSections['mutu'] && (
                  <div className="space-y-1.5">
                    {mutuEvents.map(renderCompactEventRow)}
                  </div>
                )}
              </div>
            )}

            {/* 3. Hari Libur & Hari Besar */}
            {liburEvents.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('libur')}
                  className="w-full flex items-center justify-between py-1 px-1.5 mb-1.5 rounded-lg hover:bg-slate-100 text-left transition-colors border-b border-rose-100"
                >
                  <div className="flex items-center gap-1.5">
                    <ShieldAlert className="w-3.5 h-3.5 text-rose-700" />
                    <span className="text-xs font-black uppercase tracking-wider text-rose-950">
                      Libur Nasional & Peringatan ({liburEvents.length})
                    </span>
                  </div>
                  {collapsedSections['libur'] ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
                {!collapsedSections['libur'] && (
                  <div className="space-y-1.5">
                    {liburEvents.map(renderCompactEventRow)}
                  </div>
                )}
              </div>
            )}

            {/* 4. Mahasiswa Baru */}
            {mabaEvents.length > 0 && (
              <div>
                <button
                  type="button"
                  onClick={() => toggleSection('maba')}
                  className="w-full flex items-center justify-between py-1 px-1.5 mb-1.5 rounded-lg hover:bg-slate-100 text-left transition-colors border-b border-indigo-100"
                >
                  <div className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-indigo-700" />
                    <span className="text-xs font-black uppercase tracking-wider text-indigo-950">
                      Penerimaan MABA ({mabaEvents.length})
                    </span>
                  </div>
                  {collapsedSections['maba'] ? (
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  ) : (
                    <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
                {!collapsedSections['maba'] && (
                  <div className="space-y-1.5">
                    {mabaEvents.map(renderCompactEventRow)}
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
