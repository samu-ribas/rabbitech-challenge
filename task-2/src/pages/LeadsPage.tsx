import { useCallback, useState } from 'react';

import { LeadForm } from '../components/LeadForm';
import { LeadsTable } from '../components/LeadsTable';
import { Pagination } from '../components/Pagination';
import { createLead } from '../services/leadsApi';
import { LEAD_STATUSES } from '../types/lead';
import type { LeadFormValues, LeadStatus } from '../types/lead';
import { useLeads } from '../hooks/useLeads';

export function LeadsPage() {
  const { data, status, isLoading, error, setStatus, goToPage, reload } = useLeads();
  const [createdLeadMessage, setCreatedLeadMessage] = useState<string | null>(null);

  const handleCreateLead = useCallback(async (values: LeadFormValues) => {
    const lead = await createLead(values);
    setCreatedLeadMessage(`Lead ${lead.nome} foi cadastrado.`);
    await reload(1);
    return lead;
  }, [reload]);

  function handleStatusChange(value: string) {
    if(value === '' || LEAD_STATUSES.includes(value as LeadStatus))
      setStatus(value as LeadStatus | '');
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <div>
          <p className="eyebrow">RabbITech - Gestão comercial</p>
          <h1>Leads</h1>
          <p className="intro">Cadastre novos contatos e acompanhe as oportunidades.</p>
        </div>
      </header>

      {createdLeadMessage && (
        <div className="alert alert-success page-alert" role="status">{createdLeadMessage}</div>
      )}

      <LeadForm onSubmit={handleCreateLead} />

      <section className="panel leads-panel" aria-labelledby="leads-list-title">
        <div className="list-toolbar">
          <div>
            <p className="eyebrow">Acompanhamento</p>
            <h2 id="leads-list-title">Leads cadastrados</h2>
          </div>
          <div className="filter-field">
            <label htmlFor="status-filter">Filtrar por status</label>
            <select id="status-filter" value={status} onChange={(event) => handleStatusChange(event.target.value)}>
              <option value="">Todos os status</option>
              {LEAD_STATUSES.map((leadStatus) => <option key={leadStatus} value={leadStatus}>{leadStatus}</option>)}
            </select>
          </div>
        </div>

        {error && (
          <div className="alert alert-error list-alert" role="alert">
            <span>{error}</span>
            <button className="button button-link" type="button" onClick={() => void reload()}>
              Tentar novamente
            </button>
          </div>
        )}

        <LeadsTable data={data} isLoading={isLoading} />
        <Pagination
          page={data.page}
          totalPages={data.totalPages}
          total={data.total}
          onPageChange={goToPage}
        />
      </section>
    </main>
  );
}
