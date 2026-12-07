'use client';

import React, { useRef, useState, useEffect } from 'react';
import { FamilyMember } from '../types/family';
import { SearchAutocomplete } from './SearchAutocomplete';
import {
  Lock,
  Unlock,
  RotateCcw,
  Sparkles,
  TreeDeciduous,
  Plus,
  Trash2,
  Download,
  UploadCloud,
  LayoutGrid,
  MoreVertical,
} from 'lucide-react';

interface NavbarProps {
  members: FamilyMember[];
  onSelectMember: (member: FamilyMember) => void;
  onResetView: () => void;
  isRelationshipMode: boolean;
  onToggleRelationshipMode: () => void;
  isAdminMode: boolean;
  onOpenAdminLogin: () => void;
  onToggleAdminMode: () => void;
  onAddNewMember: () => void;
  onClearAllData: () => void;
  onExportData: () => void;
  onImportData: (members: FamilyMember[]) => void;
  onResetLayout?: () => void;
  dbError?: string | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  members,
  onSelectMember,
  onResetView,
  isRelationshipMode,
  onToggleRelationshipMode,
  isAdminMode,
  onOpenAdminLogin,
  onToggleAdminMode,
  onAddNewMember,
  onClearAllData,
  onExportData,
  onImportData,
  onResetLayout,
  dbError,
}) => {
  const jsonFileInputRef = useRef<HTMLInputElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const [isToolsMenuOpen, setIsToolsMenuOpen] = useState(false);

  const hasCustomPositions = Boolean(
    onResetLayout && members.some((m) => m.custom_x !== undefined)
  );

  useEffect(() => {
    const handleOutside = (e: MouseEvent | TouchEvent) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setIsToolsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, []);

  const handleJsonUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        if (Array.isArray(json)) {
          onImportData(json);
        } else {
          alert('Format berkas tidak valid. Harap unggah berkas JSON silsilah yang sah.');
        }
      } catch {
        alert('Gagal membaca berkas JSON.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
    setIsToolsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200 shadow-soft-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Baris Utama Navbar */}
        <div className="h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          {/* Identitas Logo & Judul */}
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-zinc-950 flex items-center justify-center text-white border border-zinc-800 shadow-xs shrink-0">
              <TreeDeciduous className="w-4 h-4 sm:w-5 sm:h-5 text-darkorange-400" />
            </div>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-bold text-zinc-900 leading-tight truncate">
                Silsilah Keluarga
              </h2>
              <span className="block text-[10px] sm:text-[11px] font-semibold text-darkorange-700 truncate">
                Bani Lambri
              </span>
            </div>
          </div>

          {/* Kolom Pencarian Cepat (Tampil Inline di Tablet & Desktop >= md) */}
          <div className="hidden md:block flex-1 max-w-xs lg:max-w-sm mx-2">
            <SearchAutocomplete
              members={members}
              onSelectMember={onSelectMember}
            />
          </div>

          {/* Tombol Kontrol Utama */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Tombol Utilitas Sekunder (Tampil Inline Hanya di Layar Lebar >= xl) */}
            <div className="hidden xl:flex items-center gap-2">
              <button
                type="button"
                onClick={onResetView}
                className="p-2 rounded-xl text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200 transition flex items-center gap-1.5 text-xs font-semibold"
                title="Pusatkan kamera ke tampilan keseluruhan"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Pusatkan</span>
              </button>

              {members.length > 0 && (
                <button
                  type="button"
                  onClick={onExportData}
                  className="p-2 rounded-xl text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200 transition flex items-center gap-1.5 text-xs font-semibold"
                  title="Unduh cadangan data silsilah (JSON)"
                >
                  <Download className="w-3.5 h-3.5 text-darkorange-700" />
                  <span>Ekspor Data</span>
                </button>
              )}

              {isAdminMode && (
                <>
                  <button
                    type="button"
                    onClick={() => jsonFileInputRef.current?.click()}
                    className="p-2 rounded-xl text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200 transition flex items-center gap-1.5 text-xs font-semibold"
                    title="Pulihkan data silsilah dari berkas cadangan JSON"
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-zinc-700" />
                    <span>Impor JSON</span>
                  </button>

                  {hasCustomPositions && (
                    <button
                      type="button"
                      onClick={onResetLayout}
                      className="p-2 rounded-xl text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 border border-zinc-200 transition flex items-center gap-1.5 text-xs font-semibold"
                      title="Kembalikan posisi silsilah ke tata letak geometris otomatis"
                    >
                      <LayoutGrid className="w-3.5 h-3.5 text-darkorange-700" />
                      <span>Tata Ulang</span>
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Input File JSON Tersembunyi (Dipakai Desktop maupun Menu Mobile) */}
            <input
              ref={jsonFileInputRef}
              type="file"
              accept=".json"
              onChange={handleJsonUpload}
              className="hidden"
            />

            {/* Tombol Cek Kekerabatan */}
            {members.length >= 2 && (
              <button
                type="button"
                onClick={onToggleRelationshipMode}
                className={`p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                  isRelationshipMode
                    ? 'bg-darkorange-700 text-white shadow-soft-sm'
                    : 'text-zinc-700 hover:bg-zinc-100 border border-zinc-200'
                }`}
                title="Buka Alat Cek Hubungan Kekerabatan"
                aria-label="Cek Hubungan Kekerabatan"
              >
                <Sparkles
                  className={`w-4 h-4 sm:w-3.5 sm:h-3.5 ${
                    isRelationshipMode ? 'text-orange-200' : 'text-darkorange-500'
                  }`}
                />
                <span className="hidden lg:inline">
                  {isRelationshipMode ? 'Mode Cek Aktif' : 'Cek Kekerabatan'}
                </span>
              </button>
            )}

            {/* Tombol Tambah Anggota (Admin) */}
            {isAdminMode && (
              <button
                type="button"
                onClick={onAddNewMember}
                className="px-2.5 py-2 sm:px-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold flex items-center gap-1.5 shadow-soft-sm transition border border-zinc-700"
                title="Tambah Anggota Keluarga Baru"
              >
                <Plus className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-darkorange-400" />
                <span className="hidden sm:inline">Tambah Anggota</span>
                <span className="sm:hidden">Tambah</span>
              </button>
            )}

            {/* Indikator Status Autosave Cloud (Layar Desktop) */}
            {dbError ? (
              <div
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[11px] font-bold"
                title={dbError}
              >
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span>Cloud Terputus</span>
              </div>
            ) : (
              <div
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-700 text-[11px] font-semibold"
                title="Setiap penambahan, pengeditan, atau penghapusan anggota otomatis tersimpan langsung ke database cloud"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Autosave Cloud</span>
              </div>
            )}

            {/* Tombol Mode Admin (Kunci / Buka) */}
            {isAdminMode ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onToggleAdminMode}
                  className="px-2.5 py-2 sm:px-3 rounded-xl bg-zinc-900 text-darkorange-400 border border-zinc-800 text-xs font-bold flex items-center gap-1.5 shadow-soft-sm transition hover:bg-zinc-800"
                  title="Keluar dari Mode Admin"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Admin Aktif</span>
                </button>
                {members.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearAllData}
                    className="hidden xl:flex p-2 rounded-xl text-zinc-400 hover:text-red-600 hover:bg-red-50 transition border border-zinc-200"
                    title="Kosongkan Semua Data Silsilah"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenAdminLogin}
                className="px-2.5 py-2 sm:px-3 rounded-xl bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-bold flex items-center gap-1.5 border border-zinc-200 transition"
                title="Masuk ke Mode Admin / Editor"
              >
                <Lock className="w-3.5 h-3.5 text-zinc-500" />
                <span>Admin</span>
              </button>
            )}

            {/* Menu Dropdown Alat Tambahan untuk Mobile & Tablet (< xl) */}
            <div ref={mobileMenuRef} className="relative xl:hidden">
              <button
                type="button"
                onClick={() => setIsToolsMenuOpen((prev) => !prev)}
                aria-expanded={isToolsMenuOpen}
                aria-label="Menu alat silsilah"
                className={`p-2 rounded-xl border transition flex items-center justify-center ${
                  isToolsMenuOpen
                    ? 'bg-zinc-900 text-white border-zinc-900'
                    : 'bg-white text-zinc-700 hover:bg-zinc-100 border-zinc-200'
                }`}
              >
                <MoreVertical className="w-4 h-4" />
              </button>

              {isToolsMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-2xl shadow-2xl border border-zinc-200 p-1.5 z-50 animate-scaleIn">
                  {/* Status Sinkronisasi Cloud di Mobile */}
                  <div className="px-3 py-2 mb-1 rounded-xl bg-zinc-50 border border-zinc-100 flex items-center gap-2 text-[11px] font-semibold">
                    {dbError ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-red-500 shrink-0" />
                        <span className="text-red-700 truncate">Cloud Terputus</span>
                      </>
                    ) : (
                      <>
                        <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                        <span className="text-zinc-700 truncate">Autosave Cloud Aktif</span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onResetView();
                      setIsToolsMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-100 flex items-center gap-2.5 transition"
                  >
                    <RotateCcw className="w-4 h-4 text-zinc-500 shrink-0" />
                    <span>Pusatkan Tampilan Bagan</span>
                  </button>

                  {members.length >= 2 && (
                    <button
                      type="button"
                      onClick={() => {
                        onToggleRelationshipMode();
                        setIsToolsMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-100 flex items-center gap-2.5 transition lg:hidden"
                    >
                      <Sparkles className="w-4 h-4 text-darkorange-600 shrink-0" />
                      <span>
                        {isRelationshipMode ? 'Matikan Cek Kekerabatan' : 'Kalkulator Kekerabatan'}
                      </span>
                    </button>
                  )}

                  {members.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        onExportData();
                        setIsToolsMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-100 flex items-center gap-2.5 transition"
                    >
                      <Download className="w-4 h-4 text-darkorange-700 shrink-0" />
                      <span>Ekspor Cadangan JSON</span>
                    </button>
                  )}

                  {isAdminMode && (
                    <>
                      <button
                        type="button"
                        onClick={() => jsonFileInputRef.current?.click()}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-100 flex items-center gap-2.5 transition"
                      >
                        <UploadCloud className="w-4 h-4 text-zinc-600 shrink-0" />
                        <span>Impor Cadangan JSON</span>
                      </button>

                      {hasCustomPositions && (
                        <button
                          type="button"
                          onClick={() => {
                            onResetLayout?.();
                            setIsToolsMenuOpen(false);
                          }}
                          className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-zinc-700 hover:bg-zinc-100 flex items-center gap-2.5 transition"
                        >
                          <LayoutGrid className="w-4 h-4 text-darkorange-700 shrink-0" />
                          <span>Tata Ulang Posisi Otomatis</span>
                        </button>
                      )}

                      {members.length > 0 && (
                        <div className="mt-1 pt-1 border-t border-zinc-100">
                          <button
                            type="button"
                            onClick={() => {
                              setIsToolsMenuOpen(false);
                              onClearAllData();
                            }}
                            className="w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2.5 transition"
                          >
                            <Trash2 className="w-4 h-4 shrink-0" />
                            <span>Kosongkan Semua Data</span>
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Baris Kedua Khusus Mobile (< md): Kolom Pencarian Lebar Penuh & Jelas */}
        <div className="md:hidden pb-2.5 pt-0.5">
          <SearchAutocomplete
            members={members}
            onSelectMember={onSelectMember}
          />
        </div>
      </div>
    </header>
  );
};
