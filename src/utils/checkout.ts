import type React from 'react';
import { buildUrlWithParams, lerLeadIdUtmify } from './utm';

/**
 * Ida ao checkout com garantia de Lead ID do pixel da UTMify.
 *
 * O pixel da UTMify cria o lead via API e grava o `_id` em localStorage ("lead").
 * Se o lead já estiver pronto no clique, atualizamos o href na hora (com `jLj<_id>`
 * em `utm_source` e `src`) e deixamos o navegador seguir nativamente. Se o visitante
 * clicou antes do pixel terminar a criação do lead, esperamos até ESPERA_LEAD_MS
 * para o `_id` chegar e então redirecionamos com o lead anexado.
 */
const ESPERA_LEAD_MS = 1200;
const INTERVALO_CHECK_MS = 60;

export function irParaCheckout(e: React.MouseEvent<HTMLAnchorElement> | MouseEvent) {
  // Ctrl/Cmd+clique, botão do meio etc.: deixa o navegador abrir em outra aba.
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const anchor = e.currentTarget as HTMLAnchorElement | null;
  const hrefAtual = anchor?.href;
  if (!anchor || !hrefAtual) return;

  // Caso 1: o Lead do pixel da UTMify já está salvo no localStorage.
  // Atualiza o href sincronamente antes da navegação nativa acontecer.
  if (lerLeadIdUtmify()) {
    anchor.href = buildUrlWithParams(hrefAtual);
    return;
  }

  // Caso 2: o visitante clicou muito rápido antes de o pixel da UTMify concluir o cadastro do lead.
  // Segura brevemente (máx. 1,2s) esperando o localStorage("lead") aparecer.
  e.preventDefault();
  const inicio = Date.now();
  const checar = () => {
    if (lerLeadIdUtmify() || Date.now() - inicio >= ESPERA_LEAD_MS) {
      window.location.href = buildUrlWithParams(hrefAtual);
      return;
    }
    window.setTimeout(checar, INTERVALO_CHECK_MS);
  };
  window.setTimeout(checar, INTERVALO_CHECK_MS);
}
