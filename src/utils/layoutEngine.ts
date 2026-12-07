import { Node, Edge, MarkerType } from '@xyflow/react';
import { FamilyMember } from '../types/family';

export interface FamilyNodeData extends Record<string, unknown> {
  member: FamilyMember;
  isMarried?: boolean;
  isHighlighted?: boolean;
  isDimmed?: boolean;
  isSelectedA?: boolean;
  isSelectedB?: boolean;
  isAdminMode?: boolean;
  isRelationshipMode?: boolean;
  generationLabel?: string;
  onSelectMember?: (member: FamilyMember) => void;
  onEditMember?: (member: FamilyMember) => void;
  onDeleteMember?: (memberId: string) => void;
  onQuickChooseRelationship?: (member: FamilyMember) => void;
}

export function generateTreeLayout(
  members: FamilyMember[],
  highlightedPath: string[] = [],
  selectedAId: string | null = null,
  selectedBId: string | null = null,
  isRelationshipMode: boolean = false,
  isAdminMode: boolean = false,
  handlers?: {
    onSelectMember?: (member: FamilyMember) => void;
    onEditMember?: (member: FamilyMember) => void;
    onDeleteMember?: (memberId: string) => void;
    onQuickChooseRelationship?: (member: FamilyMember) => void;
  }
): { nodes: Node<FamilyNodeData>[]; edges: Edge[] } {
  const memberMap = new Map<string, FamilyMember>(members.map((m) => [m.id, m]));
  const hasHighlight = highlightedPath.length > 0;
  const pathSet = new Set(highlightedPath);

  // Deteksi status pernikahan dua arah
  const marriedIds = new Set<string>();
  members.forEach((m) => {
    if (m.spouse_id && memberMap.has(m.spouse_id)) {
      marriedIds.add(m.id);
      marriedIds.add(m.spouse_id);
    }
  });

  const LEVEL_Y_SPACING = 270;
  const CARD_X_SPACING = 250;
  const CENTER_X = 760;
  const START_Y = 120;

  // Hitung generasi tiap anggota
  const genMap = new Map<string, number>();
  members.forEach((m) => {
    let gen = m.generation || 1;
    if (!m.generation) {
      if (!m.father_id && !m.mother_id) {
        gen = 1;
      } else {
        const father = m.father_id ? memberMap.get(m.father_id) : null;
        const mother = m.mother_id ? memberMap.get(m.mother_id) : null;
        const parentGen = Math.max(father?.generation || 1, mother?.generation || 1);
        gen = parentGen + 1;
      }
    }
    genMap.set(m.id, gen);
  });

  // Kelompokkan anggota per generasi dan urutkan agar pasangan saling berdampingan
  const genGroups = new Map<number, FamilyMember[]>();
  members.forEach((m) => {
    const gen = genMap.get(m.id) || 1;
    if (!genGroups.has(gen)) genGroups.set(gen, []);
    genGroups.get(gen)!.push(m);
  });

  const autoPositions = new Map<string, { x: number; y: number }>();
  genGroups.forEach((group, gen) => {
    const ordered: FamilyMember[] = [];
    const placed = new Set<string>();

    group.forEach((m) => {
      if (placed.has(m.id)) return;
      ordered.push(m);
      placed.add(m.id);

      // Tempatkan pasangan yang berada di generasi sama tepat di sebelahnya
      group.forEach((candidate) => {
        if (
          !placed.has(candidate.id) &&
          (candidate.id === m.spouse_id || candidate.spouse_id === m.id)
        ) {
          ordered.push(candidate);
          placed.add(candidate.id);
        }
      });
    });

    const totalWidth = (ordered.length - 1) * CARD_X_SPACING;
    const startX = CENTER_X - totalWidth / 2;
    const y = START_Y + (gen - 1) * LEVEL_Y_SPACING;

    ordered.forEach((m, idx) => {
      autoPositions.set(m.id, {
        x: Math.round(startX + idx * CARD_X_SPACING),
        y,
      });
    });
  });

  // Simpan posisi akhir tiap node (koordinat kustom Admin diprioritaskan)
  const finalPositions = new Map<string, { x: number; y: number }>();
  const nodes: Node<FamilyNodeData>[] = members.map((member) => {
    const pos =
      member.custom_x !== undefined && member.custom_y !== undefined
        ? { x: member.custom_x, y: member.custom_y }
        : autoPositions.get(member.id) || { x: 100, y: 100 };

    finalPositions.set(member.id, pos);

    const isSelectedA = selectedAId === member.id;
    const isSelectedB = selectedBId === member.id;
    const isHighlighted = isSelectedA || isSelectedB || pathSet.has(member.id);
    const isDimmed = Boolean(selectedAId && selectedBId && hasHighlight && !isHighlighted);
    const gen = genMap.get(member.id) || 1;

    return {
      id: member.id,
      type: 'familyMember',
      position: pos,
      draggable: isAdminMode,
      data: {
        member,
        isMarried: marriedIds.has(member.id),
        isHighlighted,
        isDimmed,
        isSelectedA,
        isSelectedB,
        isAdminMode,
        isRelationshipMode,
        generationLabel: `Gen ${gen}`,
        onSelectMember: handlers?.onSelectMember,
        onEditMember: handlers?.onEditMember,
        onDeleteMember: handlers?.onDeleteMember,
        onQuickChooseRelationship: handlers?.onQuickChooseRelationship,
      },
    };
  });

  // Edge / Garis Penghubung Silsilah
  const edges: Edge[] = [];
  const processedCouples = new Set<string>();

  // 1. Garis Pernikahan (Otomatis menghubungkan sisi kanan kartu kiri ke sisi kiri kartu kanan)
  members.forEach((m) => {
    if (m.spouse_id && memberMap.has(m.spouse_id)) {
      const coupleKey = [m.id, m.spouse_id].sort().join('--');
      if (!processedCouples.has(coupleKey)) {
        processedCouples.add(coupleKey);

        const posA = finalPositions.get(m.id) || { x: 0, y: 0 };
        const posB = finalPositions.get(m.spouse_id) || { x: 0, y: 0 };
        const [leftId, rightId] = posA.x <= posB.x ? [m.id, m.spouse_id] : [m.spouse_id, m.id];

        const isPathEdge =
          pathSet.has(m.id) &&
          pathSet.has(m.spouse_id) &&
          Math.abs(highlightedPath.indexOf(m.id) - highlightedPath.indexOf(m.spouse_id)) === 1;

        const isEdgeDimmed = Boolean(selectedAId && selectedBId && hasHighlight && !isPathEdge);

        edges.push({
          id: `marriage-${coupleKey}`,
          source: leftId,
          target: rightId,
          sourceHandle: 'right-marriage',
          targetHandle: 'left-marriage',
          type: 'straight',
          animated: isPathEdge,
          label: '⚭',
          labelStyle: {
            fontSize: '13px',
            fill: isPathEdge ? '#c2410c' : '#52525b',
            fontWeight: 700,
          },
          labelBgStyle: {
            fill: '#ffffff',
            fillOpacity: 0.95,
            stroke: isPathEdge ? '#c2410c' : '#d4d4d8',
            strokeWidth: 1.5,
            rx: 8,
            ry: 8,
          },
          labelBgPadding: [6, 3],
          style: {
            stroke: isPathEdge ? '#c2410c' : '#71717a',
            strokeWidth: isPathEdge ? 3.5 : 2,
            strokeDasharray: isPathEdge ? undefined : '5,5',
            opacity: isEdgeDimmed ? 0.15 : 1,
            transition: 'all 0.3s ease',
          },
        });
      }
    }
  });

  // 2. Garis Keturunan Generasi (Vertikal Smoothstep ke Anak)
  members.forEach((child) => {
    const parentId = child.father_id || child.mother_id;
    if (parentId && memberMap.has(parentId)) {
      const isPathEdge =
        pathSet.has(child.id) &&
        pathSet.has(parentId) &&
        Math.abs(highlightedPath.indexOf(child.id) - highlightedPath.indexOf(parentId)) === 1;

      const isEdgeDimmed = Boolean(selectedAId && selectedBId && hasHighlight && !isPathEdge);

      edges.push({
        id: `lineage-${parentId}-${child.id}`,
        source: parentId,
        target: child.id,
        sourceHandle: 'bottom-child',
        targetHandle: 'top-parent',
        type: 'smoothstep',
        animated: isPathEdge,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 14,
          height: 14,
          color: isPathEdge ? '#c2410c' : '#52525b',
        },
        style: {
          stroke: isPathEdge ? '#c2410c' : '#71717a',
          strokeWidth: isPathEdge ? 3.5 : 2,
          opacity: isEdgeDimmed ? 0.15 : 1,
          transition: 'all 0.3s ease',
        },
      });
    }

    // Cabang garis dari orang tua kedua jika keduanya terdaftar
    if (
      child.father_id &&
      child.mother_id &&
      memberMap.has(child.mother_id) &&
      child.father_id !== child.mother_id
    ) {
      const secondaryParentId = child.mother_id;
      const isPathEdge =
        pathSet.has(child.id) &&
        pathSet.has(secondaryParentId) &&
        Math.abs(highlightedPath.indexOf(child.id) - highlightedPath.indexOf(secondaryParentId)) === 1;

      const isEdgeDimmed = Boolean(selectedAId && selectedBId && hasHighlight && !isPathEdge);

      edges.push({
        id: `lineage-${secondaryParentId}-${child.id}`,
        source: secondaryParentId,
        target: child.id,
        sourceHandle: 'bottom-child',
        targetHandle: 'top-parent',
        type: 'smoothstep',
        animated: isPathEdge,
        style: {
          stroke: isPathEdge ? '#c2410c' : '#a1a1aa',
          strokeWidth: isPathEdge ? 3 : 1.5,
          opacity: isEdgeDimmed ? 0.12 : 0.7,
          transition: 'all 0.3s ease',
        },
      });
    }
  });

  return { nodes, edges };
}
