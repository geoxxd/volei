import type React from 'react';

/**
 * A UTMify dispara o IC (Iniciar Finalização da Compra) na própria página de
 * checkout da Lowify, pela regra de URL configurada no painel. Então a landing
 * não precisa fazer nada especial no clique: o link abre o checkout normalmente
 * e o IC é registrado lá.
 *
 * Mantido só para não quebrar os onClick já existentes nos botões e cards.
 */
export function irParaCheckout(_e?: React.MouseEvent<HTMLAnchorElement> | MouseEvent) {
  // Sem rastreio no clique: o <a href> leva ao checkout e a UTMify registra o IC lá.
}
