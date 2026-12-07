'use client';

import React, { useState, useRef, useEffect } from 'react';
import { FamilyMember } from '../types/family';
import { Search, MapPin, X } from 'lucide-react';

interface SearchAutocompleteProps {
  members: FamilyMember[];
  onSelectMember: (member: FamilyMember) => void;
  className?: string;
}

export const SearchAutocomplete: React.FC<SearchAutocompleteProps> = ({
  members,
  onSelectMember,
  className = '',
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filteredMembers = query.trim()
    ? members.filter((m) => {
        const q = query.toLowerCase();
        return (
          m.full_name.toLowerCase().includes(q) ||
          (m.nickname && m.nickname.toLowerCase().includes(q)) ||
          (m.current_city && m.current_city.toLowerCase().includes(q)) ||
          (m.origin_city && m.origin_city.toLowerCase().includes(q))
        );
      })
    : [];

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, []);

  const handleSelect = (member: FamilyMember) => {
    onSelectMember(member);
    setIsOpen(false);
    setQuery('');
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center">
        <Search className="absolute left-3.5 w-4 h-4 text-zinc-400 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Cari nama, panggilan, atau kota..."
          aria-label="Cari anggota silsilah keluarga"
          className="w-full bg-zinc-100 hover:bg-zinc-50 focus:bg-white text-zinc-900 placeholder:text-zinc-400 rounded-full pl-9 pr-9 py-2 text-sm sm:text-xs font-medium border border-zinc-200 focus:border-zinc-900 focus:ring-1 focus:ring-zinc-900 outline-none transition"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setIsOpen(false);
            }}
            aria-label="Bersihkan pencarian"
            className="absolute right-2.5 p-1 rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/60 transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Dropdown Hasil Pencarian Otomatis (Lebar penuh & anti-terpotong di mobile) */}
      {isOpen && query.trim() && (
        <div className="absolute top-full left-0 right-0 min-w-[min(20rem,calc(100dvw-1.5rem))] mt-2 bg-white rounded-2xl shadow-2xl border border-zinc-200 overflow-hidden z-50 max-h-[60dvh] sm:max-h-80 overflow-y-auto">
          {filteredMembers.length > 0 ? (
            <div className="p-1.5">
              <div className="px-3 py-1.5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                Hasil Pencarian ({filteredMembers.length})
              </div>
              {filteredMembers.map((member) => (
                <button
                  key={member.id}
                  type="button"
                  onClick={() => handleSelect(member)}
                  className="w-full text-left px-3 py-2.5 hover:bg-zinc-50 active:bg-zinc-100 rounded-xl flex items-center gap-3 transition group"
                >
                  <div className="w-9 h-9 rounded-full overflow-hidden bg-zinc-200 shrink-0 border border-zinc-200">
                    {member.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={member.photo_url}
                        alt={member.full_name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center font-bold text-xs bg-zinc-800 text-white">
                        {member.full_name.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-xs font-bold text-zinc-900 group-hover:text-darkorange-700 truncate">
                        {member.full_name}
                      </span>
                      {member.nickname && (
                        <span className="text-[11px] text-zinc-500 font-medium shrink-0">
                          &quot;{member.nickname}&quot;
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-[11px] text-zinc-400 mt-0.5">
                      <span className="shrink-0">Gen {member.generation}</span>
                      {member.current_city && (
                        <span className="flex items-center gap-0.5 truncate">
                          <MapPin className="w-2.5 h-2.5 shrink-0" />
                          <span className="truncate">{member.current_city}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="p-4 text-center text-xs text-zinc-500">
              Tidak ditemukan anggota keluarga dengan kata kunci &quot;{query}&quot;.
            </div>
          )}
        </div>
      )}
    </div>
  );
};
