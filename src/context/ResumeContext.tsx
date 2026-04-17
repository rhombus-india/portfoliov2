import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getResumeData } from '../services/resume';
import type { ResumeResponse } from '../types/resume';

interface ResumeContextValue {
  data: ResumeResponse | null;
  loading: boolean;
  error: string | null;
}

const ResumeContext = createContext<ResumeContextValue>({
  data: null,
  loading: true,
  error: null,
});

interface ResumeProviderProps {
  children: ReactNode;
}

export function ResumeProvider({ children }: ResumeProviderProps) {
  const [data, setData] = useState<ResumeResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = import.meta.env.VITE_RESUME_API_TOKEN;

    getResumeData(token)
      .then((payload) => {
        setData(payload);
        setError(null);
      })
      .catch((err) => {
        console.error(err);
        setError(err instanceof Error ? err.message : 'Unable to load resume data.');
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <ResumeContext.Provider value={{ data, loading, error }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  return useContext(ResumeContext);
}
