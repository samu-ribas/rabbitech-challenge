export const LEAD_ORIGINS = ['Site', 'Indicação', 'Evento'] as const;
export type LeadOrigin = (typeof LEAD_ORIGINS)[number];

export const LEAD_STATUSES = ['Novo', 'Em contato', 'Convertido'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export interface Lead {
  id: string;
  nome: string;
  email: string;
  telefone: string;
  origem: LeadOrigin;
  status: LeadStatus;
  criadoEm: string;
}

export interface LeadsPage {
  items: Lead[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface LeadFormValues {
  nome: string;
  email: string;
  telefone: string;
  origem: LeadOrigin | '';
}
