import { useState, useEffect } from 'react';

export function useResumeExists(url = '/resume.pdf') {
  const [exists, setExists] = useState(false);

  useEffect(() => {
    fetch(url, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        setExists(res.ok && contentType.includes('pdf'));
      })
      .catch(() => setExists(false));
  }, [url]);

  return exists;
}