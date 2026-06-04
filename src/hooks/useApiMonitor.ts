'use client';

import { useState, useEffect, useCallback } from 'react';

export type ApiStatus = 'online' | 'offline' | 'checking' | 'waking_up';

export interface ApiEndpoint {
  id: string;
  baseUrl: string;
  status: ApiStatus;
  lastChecked: Date | null;
}

export function useApiMonitor(initialEndpoints: string[]) {
  const [endpoints, setEndpoints] = useState<ApiEndpoint[]>(
    initialEndpoints.map((url, i) => ({
      id: `api-${i}`,
      baseUrl: url,
      status: 'checking',
      lastChecked: null,
    }))
  );

  const checkStatus = useCallback(async (endpoint: ApiEndpoint) => {
    try {
      // Set to checking
      setEndpoints((prev) =>
        prev.map((e) => (e.id === endpoint.id ? { ...e, status: 'checking' } : e))
      );

      // Perform a health check/wake-up request
      // We do a GET request to the base URL which should wake up the Hugging Face space if it's sleeping
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout

      await fetch(endpoint.baseUrl, {
        method: 'GET',
        mode: 'no-cors', // We only care if it responds, and HF spaces will return 200 or 503
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      // We consider it online if fetch succeeds (even with no-cors we get an opaque response)
      setEndpoints((prev) =>
        prev.map((e) =>
          e.id === endpoint.id
            ? { ...e, status: 'online', lastChecked: new Date() }
            : e
        )
      );
    } catch (error) {
      console.warn(`API ${endpoint.baseUrl} appears offline or is waking up:`, error);

      // If it failed, it might be asleep. Set status to waking_up.
      setEndpoints((prev) =>
        prev.map((e) =>
          e.id === endpoint.id
            ? { ...e, status: 'waking_up', lastChecked: new Date() }
            : e
        )
      );

      // Fire and forget another request to try and force a wake-up
      try {
        fetch(endpoint.baseUrl, { mode: 'no-cors' }).catch(() => {});
      } catch {
        // Ignore
      }
    }
  }, []);

  const runAllChecks = useCallback(() => {
    endpoints.forEach((endpoint) => {
      checkStatus(endpoint);
    });
  }, [endpoints, checkStatus]);

  // Initial check and periodic polling
  useEffect(() => {
    // Initial check on mount
    runAllChecks();

    // Check every 30 seconds
    const interval = setInterval(() => {
      setEndpoints((currentEndpoints) => {
        currentEndpoints.forEach(checkStatus);
        return currentEndpoints;
      });
    }, 30000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addEndpoint = (url: string) => {
    const newEndpoint: ApiEndpoint = {
      id: `api-${Date.now()}`,
      baseUrl: url,
      status: 'checking',
      lastChecked: null,
    };
    setEndpoints((prev) => [...prev, newEndpoint]);
    checkStatus(newEndpoint);
  };

  const removeEndpoint = (id: string) => {
    setEndpoints((prev) => prev.filter((e) => e.id !== id));
  };

  return { endpoints, addEndpoint, removeEndpoint, runAllChecks };
}
