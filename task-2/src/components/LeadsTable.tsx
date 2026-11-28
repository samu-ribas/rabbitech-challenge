import type { Lead, LeadsPage } from '../types/lead';

interface LeadsTableProps {
  data: LeadsPage;
  isLoading: boolean;
}

function formatDate(date: string): string {
  const parsedDate = new Date(date);
  if (Number.isNaN(parsedDate.getTime())) {
    return '—';
  }

  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(parsedDate);
}

function statusClass(status: Lead['status']): string {
  return status.toLowerCase().replaceAll(' ', '-');
}

export function LeadsTable({ data, isLoading }: LeadsTableProps) {
  return (
    <div className="table-wrapper" aria-busy={isLoading}>
      <table>
        <caption className="sr-only">Leads cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">Contato</th>
            <th scope="col">Origem</th>
            <th scope="col">Status</th>
            <th scope="col">Cadastro</th>
          </tr>
        </thead>
        <tbody>
          {data.items.map((lead) => (
            <tr key={lead.id}>
              <td>
                <strong>{lead.nome}</strong>
                <span className="secondary-text">{lead.id}</span>
              </td>
              <td>
                <span>{lead.email}</span>
                <span className="secondary-text">{lead.telefone}</span>
              </td>
              <td>{lead.origem}</td>
              <td><span className={`status-badge status-${statusClass(lead.status)}`}>{lead.status}</span></td>
              <td>{formatDate(lead.criadoEm)}</td>
            </tr>
          ))}
          {data.items.length === 0 && (
            <tr>
              <td className="empty-state" colSpan={5}>
                {isLoading ? 'Carregando leads…' : 'Nenhum lead encontrado para este filtro.'}
              </td>
            </tr>
          )}
        </tbody>
      </table>
      {isLoading && data.items.length > 0 && <p className="table-loading" role="status">Atualizando lista…</p>}
    </div>
  );
}
