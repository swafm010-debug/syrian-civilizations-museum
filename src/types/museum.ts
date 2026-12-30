export type Language = 'ar' | 'en';

export interface LocalizedText {
  ar: string;
  en: string;
}

export type HallSlug =
  | 'ebla'
  | 'ugarit'
  | 'mari'
  | 'palmyra'
  | 'roman-byzantine'
  | 'islamic'
  | 'heritage';

export type MediaAssetKey =
  | 'hero'
  | 'ebla'
  | 'ugarit'
  | 'mari'
  | 'palmyra'
  | 'romanByzantine'
  | 'islamic'
  | 'heritagePlate';

export type ArtifactIllustrationType =
  | 'ebla-treaty'
  | 'ebla-lexical'
  | 'ebla-ibbit-lim'
  | 'ebla-egyptian-vessel'
  | 'ebla-inlay'
  | 'ugarit-abecedary'
  | 'ugarit-baal-cycle'
  | 'ugarit-baal-stele'
  | 'ugarit-gold-bowl'
  | 'ugarit-ivory-pyxis'
  | 'ugarit-hurrian-hymn'
  | 'mari-ebih-il'
  | 'mari-ishqi-mari'
  | 'mari-investiture'
  | 'mari-flowing-vase'
  | 'mari-ur-nanshe'
  | 'mari-arm-archive'
  | 'palmyra-tax-tariff'
  | 'palmyra-ummayat-bust'
  | 'palmyra-triad-relief'
  | 'palmyra-family-relief'
  | 'palmyra-bel-relief'
  | 'palmyra-caravan-inscription'
  | 'palmyra-zenobia-coin'
  | 'rb-paris-mosaic'
  | 'rb-dura-aphrodite'
  | 'rb-dura-inscription'
  | 'rb-syrian-glass'
  | 'rb-philip-coin'
  | 'rb-phoenix-mosaic'
  | 'rb-riha-paten'
  | 'rb-symeon-token'
  | 'heritage-brocade'
  | 'heritage-qalamun-dress'
  | 'heritage-oud'
  | 'heritage-damascus-room'
  | 'heritage-garments-group'
  | 'heritage-qudoud'
  | 'heritage-shadow-play'
  | 'heritage-glassblowing'
  | 'heritage-ghar-soap'
  | 'heritage-damascene-rose';

export type CertaintyLevel = 'confirmed' | 'approximate' | 'debated' | 'unverified';

export interface HallContentSection {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
  highlights?: LocalizedText[];
  certaintyNote?: LocalizedText;
  referenceIds: string[];
}

export interface HallTimelineEntry {
  id: string;
  dateLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  certainty: CertaintyLevel;
  referenceIds: string[];
}

export interface DiscoverQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  referenceIds: string[];
}

export interface HallDocumentedContent {
  verifiedBadgeNote: LocalizedText;
  unverifiedNotes: LocalizedText[];
  mediaCreditNote: LocalizedText;
  interactiveModule?:
    | 'ugaritic-alphabet'
    | 'mari-euphrates-map'
    | 'palmyra-caravan'
    | 'roman-byzantine-city'
    | 'syrian-heritage-journey';
  sections: HallContentSection[];
  timeline: HallTimelineEntry[];
  discoverQuestions: DiscoverQuestion[];
  referenceIds: string[];
}

export interface HallData {
  id: HallSlug;
  chapterNumber: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  shortDescription: LocalizedText;
  introduction: LocalizedText;
  regionLabel: LocalizedText;
  periodCard: {
    eraLabel: LocalizedText;
    dateStatusNote: LocalizedText;
    documentedDatePlaceholder: LocalizedText;
  };
  imageKey: MediaAssetKey;
  mapCoords: {
    x: number;
    y: number;
  };
  modelSlot: {
    plannedSubject: LocalizedText;
    glbPathPlaceholder: string;
    expectedFormat: string;
    glbPath?: string;
    modelTitle?: LocalizedText;
    modelDescription?: LocalizedText;
    modelKind?: 'educational-reconstruction' | 'digital-scan';
    materialSummary?: LocalizedText;
    sourceCredit?: LocalizedText;
  };
  mediaSlot: {
    audioTitle: LocalizedText;
    videoTitle: LocalizedText;
    localAudioPath: string | null;
    localVideoPath: string | null;
  };
  curatorialThemes: LocalizedText[];
  relatedHalls: HallSlug[];
  sitePhotos?: VerifiedPhotoMeta[];
  documentedContent?: HallDocumentedContent;
}

export interface VerifiedPhotoMeta {
  localPath: string;
  sourceUrl: string;
  institution: LocalizedText;
  authorCredit: LocalizedText;
  license: string;
  licenseUrl?: string;
  photoKind?: 'original' | 'comparative' | 'reproduction' | 'documentary';
  caption?: LocalizedText;
  modificationsNote?: LocalizedText;
}

export interface ArtifactRecord {
  id: string;
  accessionCode: string;
  hallId: HallSlug;
  title: LocalizedText;
  category: LocalizedText;
  materialNote: LocalizedText;
  functionNote?: LocalizedText;
  dimensionsNote: LocalizedText;
  findspotNote?: LocalizedText;
  dateNote?: LocalizedText;
  provenanceNote: LocalizedText;
  description: LocalizedText;
  imageKey: MediaAssetKey | null;
  photo?: VerifiedPhotoMeta;
  illustrationType?: ArtifactIllustrationType;
  imageAttribution?: LocalizedText;
  originalPhotoSource?: LocalizedText;
  isConceptualImage?: boolean;
  referenceIds?: string[];
  recordKind?: 'artifact' | 'corpus' | 'intangible';
  status: 'planned' | 'documented';
}

export interface ReferenceRecord {
  id: string;
  category: 'academic' | 'archaeology' | 'heritage' | 'digital';
  title: LocalizedText;
  authorOrInstitution: LocalizedText;
  authorNote: LocalizedText;
  sourceType: LocalizedText;
  verificationNote: LocalizedText;
  url?: string;
  urlStatusNote?: LocalizedText;
  yearNote?: LocalizedText;
  hallId?: HallSlug;
}

export interface HistoricalFigureSlot {
  id: string;
  hallId: HallSlug;
  roleTitle: LocalizedText;
  eraContext: LocalizedText;
  narrativeFocus: LocalizedText;
  implementationStage: LocalizedText;
}

export interface TeamRoleRecord {
  id: string;
  role: LocalizedText;
  responsibility: LocalizedText;
  memberPlaceholder: LocalizedText;
}

export type RouteState =
  | { page: 'home' }
  | { page: 'lobby' }
  | { page: 'hall'; slug: HallSlug }
  | { page: 'map' }
  | { page: 'gallery' }
  | { page: 'timeline' }
  | { page: 'characters' }
  | { page: 'challenge' }
  | { page: 'library' }
  | { page: 'about' };
