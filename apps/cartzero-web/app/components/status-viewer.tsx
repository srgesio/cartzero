"use client";

import { useEffect, useRef } from "react";

export function StatusViewer({ initialStatus }: { initialStatus: unknown }) {
  const preRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;

    const poll = async () => {
      try {
        const response = await fetch("/admin/api/v1/status", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (response.ok && preRef.current) {
          const data = await response.json();
          // Atualiza diretamente o nó do DOM: não dispara re-render do React
          preRef.current.textContent = JSON.stringify(data, null, 2);
        }
      } catch {
        // ignora abort no unmount ou erro transitório de rede
      }

      if (!controller.signal.aborted) {
        timer = setTimeout(poll, 1000);
      }
    };

    timer = setTimeout(poll, 1000);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return <pre ref={preRef}>{JSON.stringify(initialStatus, null, 2)}</pre>;
}
