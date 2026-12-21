# Micro Pedido

Micro frontend Next.js 14.2.15 com Pages Router. Exibe os itens selecionados e permite ajustar quantidades. Expõe o componente `./Pedido` pelo Module Federation. Quando usado sem propriedades controladas, escuta o evento `pedido:adicionar-item` na janela atual.

## Executar individualmente

```bash
npm install
npm run dev
```

Abra <http://localhost:3002>. Para testar a integração com o Cardápio, rode os três projetos e acesse o container; instruções no [README principal](../README.md).
