export type CategoryId =
  | 'janeiro-2027'
  | 'das'
  | 'declaracao-anual'
  | 'desenquadramento'
  | 'dividas'
  | 'nota-fiscal'
  | 'funcionario'
  | 'reforma-tributaria'
  | 'calculadoras'
  | 'scripts'
  | 'calendario';

export type GuideCardCategoryId = Exclude<CategoryId, 'calculadoras' | 'scripts' | 'calendario'>;

export interface CategoryMeta {
  id: CategoryId;
  label: string;
  shortLabel?: string;
}

export interface DasScenarioRow {
  atividade: string;
  detalhe: string;
  semCbsIbs: string;
  comCbsIbs: string;
}

export interface GuideCard {
  id: string;
  number: number;
  title: string;
  categories: GuideCardCategoryId[];
  categoryLabel: string;
  shortAnswer: string;
  steps: string[];
  clientMessage: string;
  deadline?: string;
  warning?: string;
  warningTitle?: string;
  keywords: string[];
  extraType?: 'das-scenarios' | 'teto-comparison' | 'nano-comparison';
  actionLink?: {
    label: string;
    targetCategory: CategoryId;
  };
}

export interface WhatsappScript {
  id: string;
  number: number;
  title: string;
  summary: string;
  message: string;
  keywords: string[];
}

export interface CalendarEntry {
  id: string;
  dateLabel: string;
  title: string;
  description: string;
  relatedCardId?: string;
}

export interface CalendarMonthGroup {
  id: string;
  monthLabel: string;
  entries: CalendarEntry[];
}
