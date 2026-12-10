# Implantação e publicação

A aplicação pública pertence a RapportTecnologia/Rapport-MetaReal. A branch main aponta para commits publicados dos dois submódulos. A branch gh-pages contém o index.html, assets, metadados e .nojekyll na raiz.

## Publicar o frontend

1. Integre e publique as mudanças em cada submódulo. Atualize os dois gitlinks no projeto raiz e abra o PR para main.
2. O CI inicializa os submódulos, instala os locks com npm ci, compila Solidity, exporta as ABIs e compara os arquivos de integração versionados. Executa lint, typecheck, testes e o build de produção. O Playwright serve a pasta dist no subcaminho real.
3. Ao integrar em main, o workflow de publicação transfere o artefato validado para uma árvore de trabalho em gh-pages, removendo da árvore de publicação os ativos obsoletos. O push é feito por avanço normal. A etapa oficial de Pages recebe exatamente a árvore desse commit.
4. No repositório raiz, Settings → Pages controla o serviço. O workflow aceita a publicação por GitHub Actions. Um primeiro push de gh-pages também permite à organização usar a origem gh-pages, pasta / (root). O workflow executa o deploy oficial explicitamente, pois um push com GITHUB_TOKEN por si só não inicia um novo build por branch.

O caminho do Vite é /Rapport-MetaReal/. Rotas internas são identificadas pelo hash e os assets próprios usam BASE_URL. A publicação do frontend funciona com o manifesto Sepolia vazio.

```mermaid
flowchart TD
  F[Publicar frontend] --> R[Fixar gitlinks na raiz]
  C[Publicar contratos] --> R
  R --> V[Validar e compilar]
  V --> P[Gravar na branch gh-pages]
  P --> G[Publicar aquela árvore no Pages]
```

## Ethereum local

Abra um terminal com npm run dev:chain e mantenha o processo em execução. Em outro rode npm run deploy:local e npm run dev. Adicione a rede Hardhat à sua carteira com RPC http://127.0.0.1:8545, chain ID 31337. Use exclusivamente uma conta de desenvolvimento. Na Central Web3 selecione Hardhat local, conecte a carteira e confira a rede.

Para validar a interface com uma carteira EIP-1193 de teste ligada ao nó real, comece com um nó recém-criado, faça deploy e seed e execute npm run build seguido de npm --prefix frontend run test:local. O teste compra o lote 1, muda para a conta de construtora, emite a proposta e retorna ao comprador para aceitar e verificar o Project NFT. Utilize um nó descartável. A extensão MetaMask pode ser usada manualmente com o mesmo fluxo.

## Sepolia

As credenciais são lidas exclusivamente pelo submódulo Solidity. Prepare smartcontracts/.env a partir de .env.example, informe as carteiras autorizadas e a URI pública de metadados. Rode npm run deploy:sepolia e npm run seed:sepolia. Confira os recibos, papéis, bytecode e catálogo. Revise os manifestos e as ABIs, publique os respectivos commits e atualize os gitlinks da raiz. O serviço de Pages não requer chave privada.
