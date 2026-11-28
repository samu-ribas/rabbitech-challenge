import { useCallback, useEffect, useRef, useState } from 'react';

import { getErrorMessage, isAbortError, listLeads } from '../services/leadsApi';
import type { LeadStatus, LeadsPage } from '../types/lead';

const EMPTY_PAGE: LeadsPage = {
  items: [],
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
};

export function useLeads() {
  const [data, setData] = useState<LeadsPage>(EMPTY_PAGE);
  const [status, setStatusState] = useState<LeadStatus | ''>('');
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);
  const abortControllerRef = useRef<AbortController | null>(null);

  const loadLeads = useCallback(async (requestedPage: number, requestedStatus: LeadStatus | '') => {
    abortControllerRef.current?.abort();

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const requestId = ++requestIdRef.current;

    setIsLoading(true);
    setError(null);

    try{
      const nextData = await listLeads(
        { page: requestedPage, status: requestedStatus },
        controller.signal,
      );

      if(requestId !== requestIdRef.current)
        return;

      setData(nextData);
      setPage(nextData.page);
    }catch (requestError){
      if(isAbortError(requestError) || requestId !== requestIdRef.current)
        return;
      setError(getErrorMessage(requestError));
    }finally{
      if(requestId === requestIdRef.current)
        setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadLeads(1, status);
  }, [loadLeads, status]);

  useEffect(() => {
    return () => abortControllerRef.current?.abort();
  }, []);

  const setStatus = useCallback((nextStatus: LeadStatus | '') => {
    if(nextStatus === status)
      return;

    abortControllerRef.current?.abort();
    requestIdRef.current += 1;
    setStatusState(nextStatus);
    setPage(1);
    setData(EMPTY_PAGE);
    setError(null);
    setIsLoading(true);
  }, [status]);

  const goToPage = useCallback((nextPage: number) => {
    const validPage = Math.max(1, Math.min(nextPage, data.totalPages));
    if(validPage === page)
      return;


    setPage(validPage);
    void loadLeads(validPage, status);
  }, [data.totalPages, loadLeads, page, status]);

  const reload = useCallback((requestedPage = page) => {
    return loadLeads(requestedPage, status);
  }, [loadLeads, page, status]);

  return {
    data,
    status,
    page,
    isLoading,
    error,
    setStatus,
    goToPage,
    reload,
  };
}
