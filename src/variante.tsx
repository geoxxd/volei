import React, { createContext, useContext } from 'react';

/**
 * Diferenças entre a página principal (/) e a versão de teste A/B (/v2).
 * A página principal usa o padrão; a /v2 passa os valores dela no AppV2.
 */
export interface Variante {
  /** Dias de garantia mostrados na página. */
  garantiaDias: number;
  /** Cards de preço inteiros clicáveis (link no card todo). */
  cardsClicaveis: boolean;
}

const PADRAO: Variante = { garantiaDias: 7, cardsClicaveis: false };

const VarianteContext = createContext<Variante>(PADRAO);

export const VarianteProvider: React.FC<{ valor: Partial<Variante>; children: React.ReactNode }> = ({ valor, children }) => (
  <VarianteContext.Provider value={{ ...PADRAO, ...valor }}>{children}</VarianteContext.Provider>
);

export const useVariante = () => useContext(VarianteContext);
