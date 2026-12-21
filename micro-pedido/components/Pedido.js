import { useEffect, useMemo, useState } from "react";

const EVENTO_ADICIONAR = "pedido:adicionar-item";

export default function Pedido({ itens: itensExternos, onItensChange }) {
  const [itensLocais, setItensLocais] = useState([]);
  const controlado = Array.isArray(itensExternos);
  const itens = controlado ? itensExternos : itensLocais;

  function atualizarItens(atualizador) {
    if (controlado) {
      onItensChange?.(atualizador(itensExternos));
    } else {
      setItensLocais(atualizador);
    }
  }

  useEffect(() => {
    // Com estado controlado pelo container, os itens chegam por propriedades.
    if (controlado) return undefined;

    function adicionarItem(event) {
      const prato = event.detail;
      if (!prato || prato.id == null || !prato.nome) return;

      setItensLocais((atuais) => {
        const existente = atuais.find((item) => item.id === prato.id);
        if (existente) {
          return atuais.map((item) =>
            item.id === prato.id ? { ...item, quantidade: item.quantidade + 1 } : item
          );
        }
        return [...atuais, { ...prato, quantidade: 1 }];
      });
    }

    // Escuta o evento global enviado para a pagina
    window.addEventListener(EVENTO_ADICIONAR, adicionarItem);
    return () => window.removeEventListener(EVENTO_ADICIONAR, adicionarItem);
  }, [controlado]);

  const totalItens = useMemo(
    () => itens.reduce((total, item) => total + item.quantidade, 0),
    [itens]
  );

  function alterarQuantidade(id, variacao) {
    atualizarItens((atuais) =>
      atuais
        .map((item) =>
          item.id === id ? { ...item, quantidade: item.quantidade + variacao } : item
        )
        .filter((item) => item.quantidade > 0)
    );
  }

  function limparPedido() {
    atualizarItens(() => []);
  }

  return (
    <section aria-labelledby="pedido-titulo" className="pedido">
      <header className="pedido__cabecalho">
        <div>
          <p className="pedido__sobretitulo">Sua seleção</p>
          <h1 id="pedido-titulo">Meu pedido</h1>
        </div>
        <span className="pedido__contador" aria-live="polite">
          {totalItens} {totalItens === 1 ? "item" : "itens"}
        </span>
      </header>

      {itens.length === 0 ? (
        <div className="pedido__vazio" role="status">
          <span className="pedido__icone" aria-hidden="true">＋</span>
          <h2>Seu pedido está vazio</h2>
          <p>Escolha seus itens no cardápio para começar.</p>
        </div>
      ) : (
        <>
          <ul className="pedido__lista">
            {itens.map((item) => (
              <li className="pedido__item" key={item.id}>
                <div className="pedido__detalhes">
                  <strong>{item.nome}</strong>
                  {item.descricao && <p>{item.descricao}</p>}
                </div>
                <div className="pedido__quantidade" aria-label={`Quantidade de ${item.nome}`}>
                  <button type="button" onClick={() => alterarQuantidade(item.id, -1)} aria-label={`Remover uma unidade de ${item.nome}`}>
                    −
                  </button>
                  <span aria-live="polite">{item.quantidade}</span>
                  <button type="button" onClick={() => alterarQuantidade(item.id, 1)} aria-label={`Adicionar uma unidade de ${item.nome}`}>
                    +
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <footer className="pedido__rodape">
            <span>{totalItens} {totalItens === 1 ? "unidade" : "unidades"}</span>
            <button className="pedido__limpar" type="button" onClick={limparPedido}>
              Limpar pedido
            </button>
          </footer>
        </>
      )}
    </section>
  );
}
