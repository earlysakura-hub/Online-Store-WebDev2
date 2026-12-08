import { useEffect, useState } from 'react';
import { supabase } from './supabase';

export async function request(path, method = 'GET', body, signal) {
  const headers = {};
  if (method !== 'GET') {
    const { data } = await supabase.auth.getSession();
    if (!data.session) throw new Error('Please sign in again.');
    headers.Authorization = 'Bearer ' + data.session.access_token;
    headers['Content-Type'] = 'application/json';
  }
  const response = await fetch('/api/products' + path, {
    method, headers, signal, body: JSON.stringify(body)
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) throw new Error(result?.error || 'Store API unavailable.');
  return result;
}

export function useProducts(id) {
  const [version, setVersion] = useState(0);
  const [state, setState] = useState({});
  useEffect(() => {
    const controller = new AbortController();
    request(id ? '/' + encodeURIComponent(id) : '', 'GET', undefined, controller.signal)
      .then(data => {
        const products = (id ? [data] : data).map(p => ({
          ...p, price: Number(p.price), description: p.description ?? '', releaseDate: p.release_date
        }));
        setState({ id, version, products });
      })
      .catch(e => {
        if (!controller.signal.aborted) setState({ id, version, error: e.message });
      });
    return () => controller.abort();
  }, [id, version]);
  return { products: [], ...(state.id === id && state.version === version ? state : { loading: true }),
    reload: () => setVersion(v => v + 1) };
}
