import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { supabase } from '../lib/supabase';
import type {
  ArtifactRecord,
  HallData,
  HallSlug,
  HistoricalFigureSlot,
  ReferenceRecord,
  TeamRoleRecord,
} from '../types/museum';

export interface MuseumContent {
  halls: HallData[];
  artifacts: ArtifactRecord[];
  references: ReferenceRecord[];
  figures: HistoricalFigureSlot[];
  teamRoles: TeamRoleRecord[];
}

const EMPTY_CONTENT: MuseumContent = {
  halls: [],
  artifacts: [],
  references: [],
  figures: [],
  teamRoles: [],
};

type ContentStatus = 'loading' | 'ready' | 'error';

interface MuseumContentValue {
  status: ContentStatus;
  content: MuseumContent;
  getHallBySlug: (slug: HallSlug) => HallData | undefined;
  getArtifactsByHall: (slug: HallSlug) => ArtifactRecord[];
  getReferencesByIds: (ids: string[]) => ReferenceRecord[];
  getAdjacentHalls: (slug: HallSlug) => { prev: HallData | null; next: HallData | null };
}

const MuseumContentContext = createContext<MuseumContentValue | null>(null);

export function MuseumContentProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<ContentStatus>('loading');
  const [content, setContent] = useState<MuseumContent>(EMPTY_CONTENT);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const [hallsRes, artifactsRes, sourcesRes, figuresRes, teamRes] = await Promise.all([
          supabase.from('halls').select('*').order('chapter_number'),
          supabase.from('artifacts').select('*').order('id'),
          supabase.from('sources').select('*').order('id'),
          supabase.from('figures').select('*').order('id'),
          supabase.from('team_roles').select('*').order('sort_order'),
        ]);

        const firstError =
          hallsRes.error ??
          artifactsRes.error ??
          sourcesRes.error ??
          figuresRes.error ??
          teamRes.error;
        if (firstError) throw firstError;
        if (cancelled) return;

        const halls = (hallsRes.data ?? []).map((row: any): HallData => ({
          id: row.id,
          chapterNumber: row.chapter_number,
          title: row.title,
          subtitle: row.subtitle,
          shortDescription: row.short_description,
          introduction: row.introduction,
          regionLabel: row.region_label,
          periodCard: row.period_card,
          imageKey: row.image_key,
          mapCoords: row.map_coords,
          modelSlot: row.model_slot ?? undefined,
          mediaSlot: row.media_slot ?? undefined,
          curatorialThemes: row.curatorial_themes ?? [],
          relatedHalls: row.related_halls ?? [],
          sitePhotos: row.site_photos ?? undefined,
          documentedContent: row.documented_content ?? undefined,
        }));

        const artifacts = (artifactsRes.data ?? []).map((row: any): ArtifactRecord => ({
          id: row.id,
          hallId: row.hall_id,
          accessionCode: row.accession_code,
          title: row.title,
          category: row.category,
          materialNote: row.material_note,
          functionNote: row.function_note ?? undefined,
          dimensionsNote: row.dimensions_note,
          findspotNote: row.findspot_note ?? undefined,
          dateNote: row.date_note ?? undefined,
          provenanceNote: row.provenance_note,
          description: row.description,
          imageKey: row.image_key ?? null,
          photo: row.photo ?? undefined,
          illustrationType: row.illustration_type ?? undefined,
          imageAttribution: row.image_attribution ?? undefined,
          originalPhotoSource: row.original_photo_source ?? undefined,
          isConceptualImage: row.is_conceptual_image ?? false,
          referenceIds: row.reference_ids ?? [],
          recordKind: row.record_kind ?? 'artifact',
          status: row.status,
        }));

        const references = (sourcesRes.data ?? []).map((row: any): ReferenceRecord => ({
          id: row.id,
          hallId: row.hall_id ?? undefined,
          category: row.category,
          title: row.title,
          authorOrInstitution: row.author_or_institution,
          authorNote: row.author_note,
          sourceType: row.source_type,
          verificationNote: row.verification_note,
          url: row.url ?? undefined,
          urlStatusNote: row.url_status_note ?? undefined,
          yearNote: row.year_note ?? undefined,
        }));

        const figures = (figuresRes.data ?? []).map((row: any): HistoricalFigureSlot => ({
          id: row.id,
          hallId: row.hall_id,
          roleTitle: row.role_title,
          eraContext: row.era_context,
          narrativeFocus: row.narrative_focus,
          implementationStage: row.implementation_stage,
        }));

        const teamRoles = (teamRes.data ?? []).map((row: any): TeamRoleRecord => ({
          id: row.id,
          role: row.role,
          responsibility: row.responsibility,
          memberPlaceholder: row.member_placeholder,
        }));

        setContent({ halls, artifacts, references, figures, teamRoles });
        setStatus('ready');
      } catch (err) {
        console.error('Failed to load museum content from the database', err);
        if (!cancelled) setStatus('error');
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const getHallBySlug = useCallback(
    (slug: HallSlug) => content.halls.find((hall) => hall.id === slug),
    [content.halls]
  );

  const getArtifactsByHall = useCallback(
    (slug: HallSlug) => content.artifacts.filter((item) => item.hallId === slug),
    [content.artifacts]
  );

  const getReferencesByIds = useCallback(
    (ids: string[]) => {
      const idSet = new Set(ids);
      return content.references.filter((ref) => idSet.has(ref.id));
    },
    [content.references]
  );

  const getAdjacentHalls = useCallback(
    (slug: HallSlug) => {
      const index = content.halls.findIndex((h) => h.id === slug);
      if (index === -1) return { prev: null, next: null };
      return {
        prev: index > 0 ? content.halls[index - 1] : null,
        next: index < content.halls.length - 1 ? content.halls[index + 1] : null,
      };
    },
    [content.halls]
  );

  const value = useMemo<MuseumContentValue>(
    () => ({
      status,
      content,
      getHallBySlug,
      getArtifactsByHall,
      getReferencesByIds,
      getAdjacentHalls,
    }),
    [status, content, getHallBySlug, getArtifactsByHall, getReferencesByIds, getAdjacentHalls]
  );

  return <MuseumContentContext.Provider value={value}>{children}</MuseumContentContext.Provider>;
}

export function useMuseumContent() {
  const ctx = useContext(MuseumContentContext);
  if (!ctx) {
    throw new Error('useMuseumContent must be used within MuseumContentProvider');
  }
  return ctx;
}
