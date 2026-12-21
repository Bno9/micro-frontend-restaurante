import Head from "next/head";
import Pedido from "@/components/Pedido";
import styles from "@/styles/Home.module.css";

export default function Home() {
  return (
    <>
      <Head>
        <title>Seu pedido | Micro Pedido</title>
        <meta name="description" content="Revise os itens do seu pedido." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className={styles.page}>
        <Pedido />
      </main>
    </>
  );
}
