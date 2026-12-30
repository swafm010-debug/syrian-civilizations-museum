import hallsRaw from './halls.json';
import artifactsRaw from './artifacts.json';
import referencesRaw from './references.json';
import figuresRaw from './figures.json';
import teamRaw from './team.json';
import type {
  ArtifactRecord,
  HallData,
  HallSlug,
  HistoricalFigureSlot,
  ReferenceRecord,
  TeamRoleRecord,
} from '../types/museum';

export const HALLS: HallData[] = hallsRaw as HallData[];
export const ARTIFACTS: ArtifactRecord[] = artifactsRaw as ArtifactRecord[];
export const REFERENCES: ReferenceRecord[] = referencesRaw as ReferenceRecord[];
export const FIGURES: HistoricalFigureSlot[] = figuresRaw as HistoricalFigureSlot[];
export const TEAM_ROLES: TeamRoleRecord[] = teamRaw as TeamRoleRecord[];

export function getHallBySlug(slug: HallSlug): HallData | undefined {
  return HALLS.find((hall) => hall.id === slug);
}

export function getArtifactsByHall(slug: HallSlug): ArtifactRecord[] {
  return ARTIFACTS.filter((item) => item.hallId === slug);
}

export function getReferencesByIds(ids: string[]): ReferenceRecord[] {
  const idSet = new Set(ids);
  return REFERENCES.filter((ref) => idSet.has(ref.id));
}

export function getAdjacentHalls(slug: HallSlug): {
  prev: HallData | null;
  next: HallData | null;
} {
  const index = HALLS.findIndex((h) => h.id === slug);
  if (index === -1) {
    return { prev: null, next: null };
  }
  return {
    prev: index > 0 ? HALLS[index - 1] : null,
    next: index < HALLS.length - 1 ? HALLS[index + 1] : null,
  };
}
