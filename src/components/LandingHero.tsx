'use client';

import React, { useEffect, useState } from 'react';
import {
  Compass,
  Sparkles,
  Users,
  GitBranch,
  ChevronDown,
  ChevronUp,
  Plus,
} from 'lucide-react';

interface LandingHeroProps {
  totalGenerations: number;
  totalMembers: number;
  totalLiving: number;
  citiesCount: number;
  onExploreCanvas: () => void;
  onOpenRelationshipFinder: () => void;
  onAddNewMember?: () => void;
  isAdminMode?: boolean;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  totalGenerations,
  totalMembers,
  totalLiving,
  citiesCount,
  onOpenRelationshipFinder,
  onAddNewMember,
  isAdminMode,
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Di layar HP (< 640px), ringkas kartu statistik secara default agar kanvas pohon lebih lega
  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 640) {
      setIsCollapsed(true);
    }
  }, []);

  return (
    <div className="relative bg-zinc-950 text-white border-b border-zinc-800 shadow-soft-md transition-all duration-200 shrink-0">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5 sm:gap-4">
          {/* Judul & Pengantar */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="px-2 py-0.5 rounded-md bg-zinc-800 text-darkorange-300 text-[10px] font-bold tracking-wider uppercase border border-zinc-700">
                Keluarga Besar Bani Lambri
              </span>
              {isCollapsed && totalMembers > 0 && (
                <span className="text-[11px] text-zinc-400 font-medium">
                  {totalGenerations} Generasi • {totalMembers} Anggota
                </span>
              )}
            </div>
            <div className="flex items-start justify-between gap-2">
              <h1 className="text-sm sm:text-xl lg:text-2xl font-bold text-white tracking-tight leading-snug">
                Bagan Silsilah Interaktif &amp; Kalkulator Kekerabatan
              </h1>

              {/* Tombol Ringkas / Statistik Khusus Mobile di Sebelah Judul */}
              <button
                type="button"
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="md:hidden shrink-0 px-2.5 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-[11px] font-semibold flex items-center gap-1 transition border border-zinc-800"
                title={isCollapsed ? 'Tampilkan statistik keluarga' : 'Sembunyikan statistik'}
              >
                <span>{isCollapsed ? 'Info' : 'Tutup'}</span>
                {isCollapsed ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            <p
              className={`text-xs sm:text-sm text-zinc-300 max-w-2xl mt-1 leading-relaxed ${
                isCollapsed ? 'hidden sm:block' : 'block'
              }`}
            >
              Jelajahi lintas generasi silsilah keluarga, pelajari riwayat asal-usul tiap anggota, dan hitung hubungan kekerabatan secara langsung tanpa memerlukan login.
            </p>
          </div>

          {/* Tombol Tindakan Cepat (Tampil di Desktop, atau saat diperluas di Mobile) */}
          <div
            className={`items-center gap-2 shrink-0 ${
              isCollapsed ? 'hidden md:flex' : 'flex flex-wrap pt-1 md:pt-0'
            }`}
          >
            <button
              type="button"
              onClick={onOpenRelationshipFinder}
              className="flex-1 sm:flex-initial justify-center px-3.5 py-2 rounded-xl bg-darkorange-700 hover:bg-darkorange-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-orange-200 shrink-0" />
              <span>Cek Kekerabatan</span>
            </button>

            {isAdminMode && onAddNewMember && (
              <button
                type="button"
                onClick={onAddNewMember}
                className="flex-1 sm:flex-initial justify-center px-3.5 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold flex items-center gap-1.5 border border-zinc-700 transition"
              >
                <Plus className="w-3.5 h-3.5 text-darkorange-400 shrink-0" />
                <span>Tambah Anggota</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden md:flex p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 text-xs font-medium items-center gap-1 transition border border-zinc-800"
              title={isCollapsed ? 'Tampilkan statistik keluarga' : 'Sembunyikan statistik'}
            >
              {isCollapsed ? (
                <>
                  <span>Statistik</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              ) : (
                <>
                  <span>Ringkas</span>
                  <ChevronUp className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Grid Statistik Keluarga */}
        {!isCollapsed && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-zinc-800/80 animate-fadeIn">
            <div className="flex items-center gap-2.5 sm:gap-3 bg-zinc-900/90 p-2.5 rounded-xl border border-zinc-800 min-w-0">
              <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-800 text-darkorange-400 shrink-0">
                <GitBranch className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                  {totalGenerations} Generasi
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">
                  Lintas Generasi
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 bg-zinc-900/90 p-2.5 rounded-xl border border-zinc-800 min-w-0">
              <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-800 text-zinc-200 shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                  {totalMembers} Anggota
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">
                  {totalLiving} Masih Hidup
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 bg-zinc-900/90 p-2.5 rounded-xl border border-zinc-800 min-w-0">
              <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-800 text-darkorange-400 shrink-0">
                <Compass className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                  {citiesCount}+ Kota
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">
                  Persebaran Domisili
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 bg-zinc-900/90 p-2.5 rounded-xl border border-zinc-800 min-w-0">
              <div className="p-1.5 sm:p-2 rounded-lg bg-zinc-800 text-zinc-200 shrink-0">
                <Sparkles className="w-4 h-4 text-darkorange-400" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                  Cek Kekerabatan
                </div>
                <div className="text-[10px] sm:text-[11px] text-zinc-400 mt-0.5 truncate">
                  Analisis Graf Otomatis
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
