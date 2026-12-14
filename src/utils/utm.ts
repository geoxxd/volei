/**
 * Utilitários de preservação de UTMs e Lead ID da UTMify nos links de checkout.
 *
 * A UTMify salva o Lead do pixel em localStorage ("lead") com `_id` e anexa
 * `jLj<lead_id>` ao `utm_source` (e ao `src` quando necessário). Como o React
 * renderiza/atualiza os links (especialmente no UpsellModal), lemos tanto a URL
 * atual quanto o storage da UTMify para nunca sobrescrever nem perder o Lead ID.
 */

const LEAD_ID_SEPARATOR = 'jLj';
const UTM_KEYS = ['utm_source', 'utm_campaign', 'utm_medium', 'utm_content', 'utm_term', 'src', 'sck', 'xcod', 'fbclid'] as const;

export function lerLeadIdUtmify(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw =
      localStorage.getItem('lead') ??
      localStorage.getItem('lead-google') ??
      localStorage.getItem('lead-tiktok') ??
      localStorage.getItem('lead-kwai');
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const activePixelId = (window as Window & { pixelId?: string }).pixelId;
    if (activePixelId && parsed?.pixelId && parsed.pixelId !== activePixelId) {
      return null;
    }
    return typeof parsed?._id === 'string' && parsed._id ? parsed._id : null;
  } catch {
    return null;
  }
}

function lerParamStorage(chave: string): string {
  try {
    const val = localStorage.getItem(chave);
    if (!val || val === 'null' || val === 'undefined') return '';
    const exp = localStorage.getItem(`${chave}_exp`);
    if (exp && new Date(exp) < new Date()) return '';
    return val;
  } catch {
    return '';
  }
}

export function buildUrlWithParams(baseUrl: string): string {
  if (typeof window === 'undefined' || !baseUrl) return baseUrl;

  try {
    const parsedUrl = new URL(baseUrl, window.location.origin);
    const currentParams = new URLSearchParams(window.location.search);

    // 1. Copia parâmetros da URL atual (preservando os já existentes na baseUrl como offer/product_id)
    currentParams.forEach((value, key) => {
      if (value && value !== 'null' && value !== 'undefined') {
        parsedUrl.searchParams.set(key, value);
      }
    });

    // 2. Fallback para os parâmetros salvos pela UTMify (window.utmParams e localStorage)
    const utmParamsGlobal = (window as Window & { utmParams?: URLSearchParams }).utmParams;
    if (utmParamsGlobal instanceof URLSearchParams) {
      utmParamsGlobal.forEach((value, key) => {
        if (value && (!parsedUrl.searchParams.has(key) || (key === 'utm_source' && value.includes(LEAD_ID_SEPARATOR)))) {
          parsedUrl.searchParams.set(key, value);
        }
      });
    }

    for (const key of UTM_KEYS) {
      if (!parsedUrl.searchParams.get(key)) {
        const saved = lerParamStorage(key);
        if (saved) parsedUrl.searchParams.set(key, saved);
      }
    }

    // 3. Garante que o Lead ID do pixel da UTMify (jLj<_id>) vá anexado ao utm_source
    //    e ao src (para que o webhook da Lowify sempre case com o Lead do pixel).
    const leadId = lerLeadIdUtmify();
    if (leadId) {
      const atualSource = parsedUrl.searchParams.get('utm_source') || 'organic';
      const sourceComLead = atualSource.includes(LEAD_ID_SEPARATOR)
        ? atualSource
        : `${atualSource}${LEAD_ID_SEPARATOR}${leadId}`;
      parsedUrl.searchParams.set('utm_source', sourceComLead);

      const atualSrc = parsedUrl.searchParams.get('src');
      if (!atualSrc) {
        parsedUrl.searchParams.set('src', sourceComLead);
      } else if (!atualSrc.includes(LEAD_ID_SEPARATOR)) {
        parsedUrl.searchParams.set('src', `${atualSrc}${LEAD_ID_SEPARATOR}${leadId}`);
      }
    }

    if (baseUrl.startsWith('http://') || baseUrl.startsWith('https://')) {
      return parsedUrl.toString();
    }
    return `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`;
  } catch {
    const separator = baseUrl.includes('?') ? '&' : '?';
    const query = window.location.search.replace(/^\?/, '');
    return query ? `${baseUrl}${separator}${query}` : baseUrl;
  }
}

/**
 * Função de rolagem suave para a seção #planos
 */
export function scrollToPlanos(e?: React.MouseEvent) {
  if (e) {
    e.preventDefault();
  }
  const element = document.getElementById('planos');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.location.hash = 'planos';
  }
}
