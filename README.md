# Rapport MetaReal

**Do virtual ao real.** Uma demonstração imobiliária da Rapport Tecnologia e Inovação, idealizada por Carlos Delfino Carvalho Pinheiro. O visitante percorre um loteamento fictício no Ceará, monta uma casa e acompanha a contratação simulada da obra. O modo inicial funciona em uma página estática, inclusive em 2D e sem carteira Ethereum.

[Abrir o site do projeto](https://rapport.tec.br/Rapport-MetaReal/) · [Guia de uso](docs/user-guide.md) · [Implantação](docs/deployment.md) · [Relatório de entrega](docs/entrega.md)

## Repositórios da organização RapportTecnologia

| Repositório | Conteúdo |
| --- | --- |
| [Rapport-MetaReal](https://github.com/RapportTecnologia/Rapport-MetaReal) | Documentação, CI, gitlinks e branch gh-pages com a compilação pública |
| [Rapport-MetaReal-Frontend](https://github.com/RapportTecnologia/Rapport-MetaReal-Frontend) | Submódulo frontend, React, Vite, TypeScript, Three.js e adaptadores Web3 |
| [Rapport-MetaReal-SmartContracts](https://github.com/RapportTecnologia/Rapport-MetaReal-SmartContracts) | Submódulo smartcontracts, Solidity, Hardhat, testes, ABIs e manifestos |

## Início rápido

```bash
git clone --recurse-submodules https://github.com/RapportTecnologia/Rapport-MetaReal.git
cd Rapport-MetaReal
npm run bootstrap
npm run dev
```

Abra o endereço local indicado pelo Vite, no caminho `/Rapport-MetaReal/`. Use Node 22 LTS e npm. Para atualizar uma cópia existente, faça pull da raiz e execute `git submodule update --init --recursive`.

## Comandos da raiz

| Comando | Resultado |
| --- | --- |
| npm run bootstrap | Inicializa os submódulos e instala dependências pelos locks |
| npm run dev | Frontend com recarga de desenvolvimento |
| npm run dev:chain | Nó Hardhat em 127.0.0.1:8545 |
| npm run compile:contracts | Compila com solc npm fixado |
| npm run deploy:local | Implanta, cadastra o catálogo e sincroniza artefatos do nó local |
| npm run deploy:sepolia | Implantação manual em rede de teste autorizada e sincronização |
| npm run seed:sepolia | Cadastra lotes e construtoras na implantação Sepolia |
| npm run sync:contracts | Exporta ABIs e copia manifestos para o frontend |
| npm run lint / npm test | Análise estática e testes unitários, de componentes e contratos |
| npm run build / npm run test:e2e | Build estático e testes de navegador sobre esse build |
| npm run validate | Sincronização, testes, análise, typecheck, build e Playwright |
 
Para o Playwright local, execute `cd frontend && npx playwright install chromium` uma vez. Consulte a validação adicional da carteira injetada no [guia de implantação](docs/deployment.md).

## Analytics

O frontend reutiliza a Google tag `G-MRDTQXT5RY` do site institucional para medição de acesso. O carregamento é assíncrono e não adiciona eventos personalizados de carteira, patrimônio ou projetos. A configuração padrão pode usar cookies conforme as configurações da propriedade Google Analytics. Consulte também o modelo de segurança.

## Guias

[Arquitetura e CI](docs/architecture.md) · [Jornada comercial](docs/business-model.md) · [Modelo de domínio](docs/domain-model.md) · [Ethereum](docs/blockchain.md) · [Metadados](docs/nft-metadata.md) · [Segurança](docs/security.md) · [Decisões](docs/adr/0001-static-first.md) · [Evoluções previstas](ROADMAP.md)

Os imóveis, empresas e valores são demonstrativos. Os certificados digitais representam ações dentro da plataforma. A transferência legal de imóveis, aprovação urbanística e contratação jurídica exigem processos próprios.
