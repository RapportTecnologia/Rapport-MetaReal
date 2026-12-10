# Arquitetura e integração contínua

O navegador carrega HTML estático, fontes e os módulos JavaScript compilados pelo Vite. O catálogo funciona com React e componentes que transformam o estado comercial em elementos acessíveis. O HashRouter mantém o caminho da aplicação após o sinal #, de modo que uma atualização solicita o mesmo index.html ao GitHub Pages.

```mermaid
flowchart TD
  V[Visitante] --> F[Frontend estático]
  F --> A[Interface de operações]
  A --> S[Simulação local]
  A --> E[Carteira Ethereum]
  S --> D[Armazenamento do navegador]
  E --> H[Hardhat]
  E --> T[Sepolia]
```

## Frontend

```mermaid
flowchart TD
  Telas --> Contexto
  Telas --> Projeto
  Projeto --> Pecas[Peças procedurais]
  Projeto --> Custos[Motor de orçamento]
  Contexto --> Adaptador
  Pecas --> WebGL
  Pecas --> Planta[Planta 2D]
```

O contexto mantém uma visão comercial, apresenta confirmações e erros e atualiza a leitura depois de um recibo. A troca de rede seleciona outro adaptador. A importação dinâmica adia a transferência do módulo Ethereum e do renderizador tridimensional até seu primeiro uso.

React Three Fiber converte componentes declarativos em objetos do Three.js. A seleção de uma malha usa o raycasting da biblioteca para identificar a interseção entre um raio da câmera e o terreno. OrbitControls gira, aproxima e desloca a câmera. A navegação em primeira pessoa usa o bloqueio opcional do ponteiro. Árvores, postes e calçadas compartilham geometrias e materiais via InstancedMesh. O quiosque usa níveis de detalhe por distância. A câmera exclui do desenho objetos fora do seu volume visível. O canvas redesenha sob demanda.
  
Low limita o DPR a 1, reduz as copas e desativa sombras. Medium e High elevam densidade, resolução e iluminação. O diagnóstico mede os intervalos entre quadros enquanto a cena está em movimento. Uma cena parada em renderização sob demanda não fornece uma medida contínua de FPS. O mapa e a planta em 2D independem do contexto WebGL.

## Integração contínua

```mermaid
flowchart TD
  P[Pull request] --> C[Clonar com submódulos]
  M[Push em main] --> C
  C --> D[Instalar pelos locks]
  D --> A[Compilar e conferir artefatos]
  A --> U[Testes e lint]
  U --> B[Build de produção]
  B --> E[Fluxo Playwright]
  E --> G{Origem em main}
  G -->|Sim| H[Commit em gh-pages]
  H --> S[GitHub Pages]
```

O workflow de publicação recebe o artefato produzido pela validação, grava os arquivos em gh-pages por avanço normal e aciona o serviço oficial de Pages para essa origem. Uma leitura de version.json confere o SHA na página pública. Submódulos e workflows permanecem na árvore de código-fonte.
