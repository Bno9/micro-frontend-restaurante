# Aplicação de micro frontends

Projeto com três aplicações Next.js 14.2.15 usando Pages Router e Webpack Module Federation:

- `micro-cardapio` expõe `./Cardapio` na porta 3001.
- `micro-pedido` expõe `./Pedido` na porta 3002.
- `container` consome os dois e roda na porta 3000.

## Requisitos

Node.js e npm instalados. Instale as dependências em cada aplicação:

```bash
cd micro-cardapio && npm install
cd ../micro-pedido && npm install
cd ../container && npm install
```

## Rodar o sistema integrado

Abra três terminais na raiz do projeto e inicie os serviços:

```bash
cd micro-cardapio && npm run dev
```

```bash
cd micro-pedido && npm run dev
```

```bash
cd container && npm run dev
```

Acesse <http://localhost:3000>. O container carrega os componentes remotos com `React.lazy` e `Suspense`. O Cardápio chama `onAdicionar`; o container mantém a lista em estado React e passa os itens ao Pedido. Assim, as duas telas precisam estar montadas pelo container para compartilhar esse estado.

## Abrir cada micro individualmente

- Cardápio: <http://localhost:3001>
- Pedido: <http://localhost:3002>

Essas URLs permitem verificar cada aplicação separadamente. O evento `pedido:adicionar-item` também está disponível como integração por evento global quando ambos os componentes estão montados na mesma página e janela. Eventos de `window` não atravessam abas ou páginas independentes.

## Module Federation

Cada micro expõe seu componente pelo `NextFederationPlugin`. O container aponta para os `remoteEntry.js` de desenvolvimento nas portas 3001 e 3002. As aplicações precisam estar rodando para o container carregar os remotes.

Os scripts de desenvolvimento ativam `NEXT_PRIVATE_LOCAL_WEBPACK`, e os projetos fixam `enhanced-resolve` em 5.18.3 para manter compatibilidade com a configuração atual do Next.js e do plugin.
