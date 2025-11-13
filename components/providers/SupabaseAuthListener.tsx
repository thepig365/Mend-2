'use client';

import { useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

function createLogEvent(message: string, payload?: any) {
  return {
    at: new Date().toISOString(),
    message,
    payload,
  };
}

export default function SupabaseAuthListener() {
  useEffect(() => {
    let subscription: { unsubscribe: () => void } | null = null;

    try {
      const supabase = createClient();

      const { data } = supabase.auth.onAuthStateChange((event, session) => {
        fetch('/api/auth/callback', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ event, session }),
        })
          .then((response) => {
            if (!response.ok) {
              console.warn(createLogEvent('Auth callback responded with non-OK status', response.status));
            }
          })
          .catch((error) => {
            console.warn(createLogEvent('Auth listener sync failed', error));
          });
      });

      subscription = data.subscription;
    } catch (error) {
      console.warn(createLogEvent('Supabase auth listener unavailable', error));
    }

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  return null;
}
