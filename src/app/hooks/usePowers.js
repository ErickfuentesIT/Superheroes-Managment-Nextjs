'use client';

import { useState, useEffect } from 'react';
import api from '../services/api';

export function usePowers() {
  const [powers, setPowers] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(function () {
    async function getPowers() {
      try {
        setIsLoading(true);
        setError('');
        const res = await api.get('powers');
        if (res.status !== 200)
          throw new Error('No se han podido obtener los datos!');
        console.log(res);
        setPowers(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    getPowers();
  }, []);

  return { powers, error, isLoading };
}
