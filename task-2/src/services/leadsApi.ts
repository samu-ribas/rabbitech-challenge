import type { Lead, LeadFormValues, LeadStatus, LeadsPage } from '../types/lead';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001').replace(/\/+$/, '');

interface ApiSuccess<T> {
  data: T;
}

interface ApiErrorBody {
  error: {
    code?: unknown;
    message?: unknown;
  };
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status: number, code = 'UNKNOWN_ERROR') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

function isApiErrorBody(payload: unknown): payload is ApiErrorBody {
  if (typeof payload !== 'object' || payload === null || !('error' in payload)) {
    return false;
  }

  const error = payload.error;
  return typeof error === 'object' && error !== null && 'message' in error;
}

async function parseJson(response: Response): Promise<unknown> {
  const body = await response.text();
  if (!body) {
    return null;
  }

  try {
    return JSON.parse(body) as unknown;
  } catch {
    return null;
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;

  try{
    response = await fetch(url, init);
  }catch(error){
    if(isAbortError(error))
      throw error;
    throw new ApiError(
      'Não foi possível conectar à API. Verifique se a rabbitech-api está em execução.',
      0,
      'NETWORK_ERROR',
    );
  }

  const payload = await parseJson(response);

  if(!response.ok){
    const message = isApiErrorBody(payload) && typeof payload.error.message === 'string'
      ? payload.error.message
      : `A API respondeu com erro ${response.status}.`;
    const code = isApiErrorBody(payload) && typeof payload.error.code === 'string'
      ? payload.error.code
      : 'HTTP_ERROR';

    throw new ApiError(message, response.status, code);
  }

  if(typeof payload !== 'object' || payload === null || !('data' in payload))
    throw new ApiError('A API retornou uma resposta inválida.', response.status, 'INVALID_RESPONSE');

  return (payload as ApiSuccess<T>).data;
}

export function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === 'AbortError';
}

export function getErrorMessage(error: unknown): string {
  if(error instanceof ApiError)
    return error.message;

  if(error instanceof Error && error.message)
    return error.message;

  return 'Não conseguimos identificar o erro. Tente novamente.';
}

interface ListLeadsParams {
  page: number;
  status: LeadStatus | '';
}

export function listLeads(params: ListLeadsParams, signal?: AbortSignal): Promise<LeadsPage> {
  const searchParams = new URLSearchParams({
    page: String(params.page),
    limit: '10',
  });

  if(params.status)
    searchParams.set('status', params.status);

  return request<LeadsPage>(`${API_BASE_URL}/leads?${searchParams.toString()}`, { signal });
}

export function createLead(values: LeadFormValues, signal?: AbortSignal): Promise<Lead> {
  return request<Lead>(`${API_BASE_URL}/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(values),
    signal,
  });
}
