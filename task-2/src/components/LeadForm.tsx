import { useState, type ChangeEvent, type SubmitEvent } from 'react';

import { getErrorMessage } from '../services/leadsApi';
import { LEAD_ORIGINS, type Lead, type LeadFormValues } from '../types/lead';

const INITIAL_VALUES: LeadFormValues = {
  nome: '',
  email: '',
  telefone: '',
  origem: '',
};

type FieldErrors = Partial<Record<keyof LeadFormValues, string>>;

interface LeadFormProps {
  onSubmit: (values: LeadFormValues) => Promise<Lead>;
}

function validate(values: LeadFormValues): FieldErrors 
{
  const errors: FieldErrors = {};

  if(!values.nome.trim())
    errors.nome = 'Informe o nome do lead.';

  if(!values.email.trim())
    errors.email = 'Informe o e-mail do lead.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Informe um e-mail válido.';

  if(!values.telefone.trim())
    errors.telefone = 'Informe o telefone do lead.';

  if(!values.origem)
    errors.origem = 'Selecione a origem do lead.';

  return errors;
}

export function LeadForm({ onSubmit }: LeadFormProps) 
{
  const [values, setValues] = useState<LeadFormValues>({ ...INITIAL_VALUES });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) 
  {
    const field = event.target.name as keyof LeadFormValues;
    const value = event.target.value;

    setValues((currentValues) => ({ ...currentValues, [field]: value }));
    setErrors((currentErrors) => {
      if (!currentErrors[field]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[field];
      return nextErrors;
    });
    setServerError(null);
    setSuccessMessage(null);
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validate(values);
    if(Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setServerError(null);
      return;
    }

    setErrors({});
    setServerError(null);
    setSuccessMessage(null);
    setIsSubmitting(true);

    try{
      await onSubmit({
        ...values,
        nome: values.nome.trim(),
        email: values.email.trim(),
        telefone: values.telefone.trim(),
      });
      setValues({ ...INITIAL_VALUES });
      setSuccessMessage('Lead cadastrado com sucesso.');
    }catch(submitError){
      setServerError(getErrorMessage(submitError));
    }finally{
      setIsSubmitting(false);
    }
  }

  return (
    <section className="panel form-panel" aria-labelledby="new-lead-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Novo cadastro</p>
          <h2 id="new-lead-title">Cadastrar lead</h2>
        </div>
      </div>

      {serverError && <div className="alert alert-error" role="alert">{serverError}</div>}
      {successMessage && <div className="alert alert-success" role="status">{successMessage}</div>}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field field-wide">
            <label htmlFor="nome">Nome</label>
            <input
              id="nome"
              name="nome"
              value={values.nome}
              onChange={handleChange}
              aria-invalid={Boolean(errors.nome)}
              aria-describedby={errors.nome ? 'nome-error' : undefined}
              autoComplete="name"
              placeholder="Nome completo"
            />
            {errors.nome && <span className="field-error" id="nome-error">{errors.nome}</span>}
          </div>

          <div className="field">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              autoComplete="email"
              placeholder="nome@empresa.com"
            />
            {errors.email && <span className="field-error" id="email-error">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="telefone">Telefone</label>
            <input
              id="telefone"
              name="telefone"
              type="tel"
              value={values.telefone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.telefone)}
              aria-describedby={errors.telefone ? 'telefone-error' : undefined}
              autoComplete="tel"
              placeholder="(42) 91234-5678"
            />
            {errors.telefone && <span className="field-error" id="telefone-error">{errors.telefone}</span>}
          </div>

          <div className="field">
            <label htmlFor="origem">Origem</label>
            <select
              id="origem"
              name="origem"
              value={values.origem}
              onChange={handleChange}
              aria-invalid={Boolean(errors.origem)}
              aria-describedby={errors.origem ? 'origem-error' : undefined}
            >
              <option value="">Selecione uma origem</option>
              {LEAD_ORIGINS.map((origin) => <option key={origin} value={origin}>{origin}</option>)}
            </select>
            {errors.origem && <span className="field-error" id="origem-error">{errors.origem}</span>}
          </div>
        </div>

        <button className="button button-primary form-submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Salvando…' : 'Cadastrar lead'}
        </button>
      </form>
    </section>
  );
}
