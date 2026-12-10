# Relatório de entrega do MVP

## Resultado e repositórios

O Rapport MetaReal permite visitar dois loteamentos fictícios, selecionar entre 40 terrenos iniciais, adquirir um lote, personalizar um dos cinco modelos de casa e comparar propostas de três construtoras. O patrimônio reúne certificados, rascunhos, orçamento e histórico. A simulação funciona sem conta externa. O fluxo 2D atende ao mesmo processo comercial da maquete 3D.

O projeto está dividido em [raiz](https://github.com/RapportTecnologia/Rapport-MetaReal), [frontend](https://github.com/RapportTecnologia/Rapport-MetaReal-Frontend) e [smart contracts](https://github.com/RapportTecnologia/Rapport-MetaReal-SmartContracts). Cada repositório possui main, história e documentação próprias. As branches iniciais de implementação são feature/mvp, feature/virtual-catalog e feature/marketplace. A raiz registra os commits integrados como gitlinks. A URL de projeto configurada é https://rapport.tec.br/Rapport-MetaReal/. A revisão publicada pode ser conferida em gh-pages e no histórico de Actions.

## Validação

| Verificação | O que foi exercitado |
| --- | --- |
| Hardhat, 11 casos | Papéis, lote único, venda concorrente, preço, emissores, proposta válida, prazo, titular, rejeição ou cancelamento, retirada, pausa, restrição de transferência, atomicidade e inspeção da guarda de reentrada |
| Vitest, 15 casos | Catálogo, cinco áreas de referência, orçamento, recuos, peças, hash, importação, persistência, saldo, compra, propostas, expiração, bloqueio de Mainnet, rejeição de carteira e mudança de ambiente |
| Playwright, 3 casos de hospedagem estática | Jornada completa e recarga do patrimônio, layout móvel, assets e metadados sob o subcaminho e fallback automático sem WebGL |
| Playwright, integração em Hardhat | Conta de comprador adquire o lote 1, solicita uma proposta, conta de construtora registra a cotação, comprador paga e recebe o Project NFT |
| Inspeção visual em Chromium com WebGL por software | Maquete de lotes em vista aérea, qualidade Medium, residência configurada com piscina e exportação de imagem PNG |
| Ferramentas | TypeScript, ESLint, compilação Solidity e build Vite de produção |

A carteira usada no teste de integração é um provedor EIP-1193 de teste ligado a transações reais de um Hardhat descartável. A extensão MetaMask em um perfil pessoal e as GPUs físicas dos visitantes requerem validação de campo.

## Versões e revisões

| Área | Versões fixadas |
| --- | --- |
| Interface | React 19.2.3, Vite 7.2.2, TypeScript 5.9.3, React Router DOM 7.18.7 |
| Gráficos | Three.js 0.180.0, React Three Fiber 9.4.0 |
| Web3 e dados | Wagmi Core 2.22.1, Viem 2.58.11, Zod 4.6.7 |
| Contratos | Solidity 0.8.28, Hardhat 2.28.0, OpenZeppelin Contracts 5.4.0, Ethers 6.15.0 |
| Testes | Vitest 3.2.4, React Testing Library 16.3.0, Playwright 1.56.1 |

O frontend teve a primeira integração em [a2cb600](https://github.com/RapportTecnologia/Rapport-MetaReal-Frontend/commit/a2cb6007dc09a65678bd13cb952699d6137d160e) e os contratos em [25c4f0b](https://github.com/RapportTecnologia/Rapport-MetaReal-SmartContracts/commit/25c4f0b0c351c8b93c2612f47745deaa84641698). A atualização de domínio em [b56e21f](https://github.com/RapportTecnologia/Rapport-MetaReal-Frontend/commit/b56e21ff6ff7726386f58a7226c3b436b1ccf3fa) fixa o endereço HTTPS final. O histórico da raiz inclui o [PR inicial](https://github.com/RapportTecnologia/Rapport-MetaReal/pull/2) e a publicação nativa a partir da branch gh-pages. A verificação npm audit --omit=dev retornou zero alertas conhecidos nas dependências de produção dos dois submódulos na validação de entrega.

## Web3 e operação

O [manifesto local](https://github.com/RapportTecnologia/Rapport-MetaReal-SmartContracts/blob/25c4f0b0c351c8b93c2612f47745deaa84641698/deployments/local.json) registra a rede 31337, o bloco 1 e o conjunto testado. Os três hashes estão na ordem Land NFT, Project NFT e marketplace. O seed cadastrou 40 lotes e autorizou três contas de construtoras.

| Contrato em Hardhat | Endereço da implantação de teste |
| --- | --- |
| MetaRealLandNFT | `0x5FbDB2315678afecb367f032d93F642f64180aa3` |
| MetaRealProjectNFT | `0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512` |
| MetaRealMarketplace | `0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0` |

Em Sepolia, os endereços permanecem nulos. A publicação do frontend dispensa uma conta de deploy. O proprietário pode executar a implantação separadamente com recursos de teste e carteiras autorizadas.

Os procedimentos de instalação, execução, testes e deploy estão no [README](../README.md) e no [guia de implantação](deployment.md). As versões exatas, inclusive as transitivas, estão nos package-lock.json de cada repositório.

## Limitações e sequência proposta

A simulação e os rascunhos usam armazenamento local. O projeto JSON deve ser guardado para movimentação entre dispositivos. O mapa representa coordenadas fictícias e o configurador trabalha com volumes retangulares e preços ilustrativos. O número de lotes e pedidos é pequeno o bastante para leituras sequenciais em lotes pelo navegador. Um catálogo de produção precisará de paginação e indexação de eventos adequadas à escala.

Os contratos carecem de auditoria independente. A tarefa seguinte é validar a experiência em equipamentos modestos e em uma extensão MetaMask real, seguida de uma implantação assistida na Sepolia. As condições e integrações futuras estão no [roadmap](../ROADMAP.md).
