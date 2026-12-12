import type React from 'react';

/**
 * Ida ao checkout esperando o IC (Iniciar Finalização da Compra) da Lowtrack.
 *
 * O pixel da Lowtrack manda o IC no clique do link da Lowify, mas o navegador
 * sai da página no mesmo instante. No navegador do Instagram (principalmente
 * no iPhone) esse envio é cortado e o IC se perde: em 09/12 foram 13 checkouts
 * iniciados e só 6 ICs. Aqui o clique fica segurado até a Lowtrack responder,
 * com espera máxima de ESPERA_MAXIMA_MS, e só então a pessoa vai ao checkout.
 */

const ESPERA_MAXIMA_MS = 1500;
const ROTA_DO_IC = 'lowtrack.com.br/api/ic';

declare global {
  interface Window {
    LowTrack?: { trackIC: () => void };
  }
}

/** O IC desse clique já voltou da Lowtrack? (pedido começou perto do clique e terminou) */
function icJaConfirmado(desde: number): boolean {
  return (performance.getEntriesByType('resource') as PerformanceResourceTiming[])
    .some((r) => r.name.includes(ROTA_DO_IC) && r.startTime >= desde && r.responseEnd > 0);
}

/**
 * Navega sem passar pelos "ganchos" da Lowtrack (location.href e window.open),
 * que mandariam um segundo IC. Um <a> fora da página não chega aos ouvintes
 * de clique do documento, mas navega normalmente.
 */
function navegar(destino: string) {
  const link = document.createElement('a');
  link.href = destino;
  link.click();
}

/** Serve para os links em React e para links comuns (roleta), por isso aceita os dois tipos de clique. */
export function irParaCheckout(e: React.MouseEvent<HTMLAnchorElement> | MouseEvent) {
  // Ctrl/Cmd+clique, botão do meio etc.: deixa o navegador abrir em outra aba.
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const destino = (e.currentTarget as HTMLAnchorElement | null)?.href;
  // Sem o pixel (bloqueador de anúncio, falha de rede) não há o que esperar.
  if (!destino || !window.LowTrack || typeof PerformanceObserver === 'undefined') return;

  e.preventDefault();
  // O pixel pode ter mandado o IC no pointerdown/mousedown, antes deste clique.
  const desde = performance.now() - 2000;
  let saiu = false;
  let observador: PerformanceObserver | null = null;
  let relogio = 0;

  const sair = () => {
    if (saiu) return;
    saiu = true;
    observador?.disconnect();
    window.clearTimeout(relogio);
    navegar(destino);
  };

  relogio = window.setTimeout(sair, ESPERA_MAXIMA_MS);
  try {
    observador = new PerformanceObserver(() => {
      if (icJaConfirmado(desde)) sair();
    });
    observador.observe({ type: 'resource', buffered: false });
  } catch {
    // Navegador sem suporte: fica só a espera máxima.
  }
  if (icJaConfirmado(desde)) sair();
}
