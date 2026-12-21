import Head from "next/head";
import React, { Suspense, useEffect, useState } from "react";
import styles from "@/styles/Home.module.css";

const Cardapio = React.lazy(() => import("cardapio/Cardapio"));
const Pedido = React.lazy(() => import("pedido/Pedido"));

export default function Home() {
  // O container mantém o estado para conectar os dois componentes remotos.
  const [itens, setItens] = useState([]);
  const [remotesReady, setRemotesReady] = useState(false);

  // Aguarda o carregamento do container antes de carregar os remotes no navegador.
  useEffect(() => {
    setRemotesReady(true);
  }, []);

  function adicionarItem(prato) {
    setItens((atuais) => {
      const existente = atuais.find((item) => item.id === prato.id);
      if (existente) {
        return atuais.map((item) =>
          item.id === prato.id ? { ...item, quantidade: item.quantidade + 1 } : item
        );
      }
      return [...atuais, { ...prato, quantidade: 1 }];
    });
  }

  return (
    <>
      <Head>
        <title>Cardápio e pedido</title>
        <meta name="description" content="Monte seu pedido pelo cardápio." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>FEITO NA HORA</p>
          <h1>Seu próximo favorito começa aqui.</h1>
          <p>Escolha no cardápio e acompanhe seu pedido.</p>
        </header>
        <div className={styles.content}>
          {remotesReady ? (
            <>
              <Suspense fallback={<p className={styles.loading}>Carregando cardápio…</p>}>
                <Cardapio onAdicionar={adicionarItem} />
              </Suspense>
              <Suspense fallback={<p className={styles.loading}>Carregando pedido…</p>}>
                <Pedido itens={itens} onItensChange={setItens} />
              </Suspense>
            </>
          ) : (
            <>
              <p className={styles.loading}>Carregando cardápio…</p>
              <p className={styles.loading}>Carregando pedido…</p>
            </>
          )}
        </div>
      </main>
    </>
  );
}
