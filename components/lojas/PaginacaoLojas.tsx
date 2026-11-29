"use client";

export type ItemPaginacao = number | "reticencias-inicio" | "reticencias-fim";

/**
 * Monta até 5 botões numéricos por vez, usando reticências quando o total
 * ultrapassa 5 páginas.
 */
export function gerarItensPaginacao(
  paginaAtual: number,
  totalPaginas: number,
): ItemPaginacao[] {
  if (totalPaginas <= 5) {
    return Array.from({ length: totalPaginas }, (_, indice) => indice + 1);
  }

  const inicioMiolo = Math.max(2, Math.min(paginaAtual - 1, totalPaginas - 3));
  const fimMiolo = inicioMiolo + 2;

  const itens: ItemPaginacao[] = [1];
  if (inicioMiolo > 2) itens.push("reticencias-inicio");
  for (let pagina = inicioMiolo; pagina <= fimMiolo; pagina += 1) {
    itens.push(pagina);
  }
  if (fimMiolo < totalPaginas - 1) itens.push("reticencias-fim");
  itens.push(totalPaginas);

  return itens;
}

type PropsSeta = {
  direcao: "anterior" | "proxima";
  desabilitado: boolean;
  aoClicar: () => void;
};

function BotaoSetaPaginacao({ direcao, desabilitado, aoClicar }: PropsSeta) {
  const anterior = direcao === "anterior";
  return (
    <button
      type="button"
      // aria-disabled em vez de disabled: o botão que chega ao limite continua
      // com o foco do teclado, que antes ia para o início da página.
      onClick={desabilitado ? undefined : aoClicar}
      aria-disabled={desabilitado}
      aria-label={anterior ? "Página anterior" : "Próxima página"}
      className="inline-flex h-10 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full min-[390px]:w-10 text-black transition-colors hover:text-[#6a38ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a38ff] focus-visible:ring-offset-2 aria-disabled:cursor-default aria-disabled:opacity-30 aria-disabled:hover:text-black"
    >
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points={anterior ? "15 18 9 12 15 6" : "9 18 15 12 9 6"} />
      </svg>
    </button>
  );
}

type Props = {
  paginaAtual: number;
  totalPaginas: number;
  aoMudarPagina: (pagina: number) => void;
};

/** Barra de navegação por páginas para a listagem de lojas. */
export default function PaginacaoLojas({
  paginaAtual,
  totalPaginas,
  aoMudarPagina,
}: Props) {
  if (totalPaginas <= 1) return null;

  const itens = gerarItensPaginacao(paginaAtual, totalPaginas);

  return (
    <nav
      aria-label="Paginação de lojas"
      className="mt-12 flex items-center justify-center gap-1 min-[390px]:gap-2 sm:gap-6"
    >
      <BotaoSetaPaginacao
        direcao="anterior"
        desabilitado={paginaAtual === 1}
        aoClicar={() => aoMudarPagina(Math.max(1, paginaAtual - 1))}
      />

      {/* No celular os itens ficam menores: 7 deles e as setas cabem em 320px. */}
      <div className="flex items-center gap-0.5 min-[390px]:gap-1 sm:gap-5">
        {itens.map((item) => {
          if (typeof item !== "number") {
            return (
              <span
                key={item}
                aria-hidden="true"
                className="select-none text-base text-black/50 min-[390px]:px-0.5 min-[390px]:text-lg sm:px-1 sm:text-2xl"
              >
                ...
              </span>
            );
          }

          const ativa = item === paginaAtual;
          return (
            <button
              key={item}
              type="button"
              onClick={() => aoMudarPagina(item)}
              aria-current={ativa ? "page" : undefined}
              aria-label={`Página ${item}`}
              className={`inline-flex min-h-10 min-w-7 cursor-pointer items-center justify-center rounded px-0.5 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6a38ff] focus-visible:ring-offset-2 min-[390px]:min-w-8 min-[390px]:text-lg sm:px-1 sm:text-2xl ${
                ativa
                  ? "font-bold text-black"
                  : "font-normal text-black/60 hover:text-black"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <BotaoSetaPaginacao
        direcao="proxima"
        desabilitado={paginaAtual === totalPaginas}
        aoClicar={() => aoMudarPagina(Math.min(totalPaginas, paginaAtual + 1))}
      />
    </nav>
  );
}
