# Implantação e publicação

A aplicação pública pertence a RapportTecnologia/Rapport-MetaReal. A branch main aponta para commits publicados dos dois submódulos. A branch gh-pages contém o index.html, assets, metadados e .nojekyll na raiz.

## Publicar o frontend

1. Integre e publique as mudanças em cada submódulo. Atualize os dois gitlinks no projeto raiz e abra o PR para main.
2. O CI inicializa os submódulos, instala os locks com npm ci, compila Solidity, exporta as ABIs e compara os arquivos de integração versionados. Executa lint, typecheck, testes e o build de produção. O Playwright serve a pasta dist no subcaminho real.
3. Ao integrar em main, o workflow de publicação transfere o artefato validado para uma árvore de trabalho em gh-pages, removendo da árvore de publicação os ativos obsoletos. O push é feito por avanço normal. O arquivo version.json registra o SHA do main correspondente.
4. No repositório raiz, Settings → Pages controla o serviço. Neste projeto a origem configurada é gh-pages, pasta / (root). O workflow solicita o build oficial dessa branch pela API de Pages e só confirma o resultado após ler o SHA no version.json público. O ambiente protegido recebe o deploy nativo da própria branch. Caso a organização selecione a origem GitHub Actions no futuro, o workflow exporta a árvore de gh-pages e usa as ações oficiais de artefato e deploy.

O domínio HTTPS herdado da organização é https://rapport.tec.br/Rapport-MetaReal/. O caminho do Vite é /Rapport-MetaReal/. Rotas internas são identificadas pelo hash e os assets próprios usam BASE_URL. A publicação do frontend funciona com o manifesto Sepolia vazio.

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
