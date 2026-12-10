# Ethereum e a simulação

IBlockchainAdapter expõe a leitura da carteira, rede, catálogo, NFTs, propostas e histórico, além de comandos de escrita. O modo selecionado identifica a origem dos dados. Na simulação a carteira e os IDs começam com SIM. Em Hardhat e Sepolia a biblioteca Viem codifica os argumentos segundo a ABI. Wagmi Core gerencia a conexão EIP-1193. Os papéis são consultados com hasRole.

Antes de enviar, o adaptador confere a conta, o chain ID e a presença de bytecode, simula a chamada e estima o gás. A carteira recebe a solicitação de assinatura. O hash da transação entra no diário do navegador assim que o envio retorna. O adaptador consulta o recibo no próximo acesso se a confirmação ficou pendente. Os eventos públicos reconstituem o histórico em outros navegadores. A varredura avança em lotes de até 5.000 blocos por leitura e guarda o progresso localmente. A titularidade, os registros de pedidos e os estados das propostas são reconstruídos das leituras do contrato.

```mermaid
flowchart TD
  A[Administrador] --> M[Marketplace]
  B[Comprador] --> M
  C[Construtora] --> M
  M --> L[MetaRealLandNFT]
  M --> P[MetaRealProjectNFT]
  M --> T[Créditos para retirada]
```

Os certificados ERC-721 ficam associados à carteira que executou a compra ou pagamento. A biblioteca OpenZeppelin permite aplicar a política de emissão em _update. O comprador recebe o token na mesma transação que contabiliza o crédito. Se a emissão falhar, o contrato reverte as alterações. A retirada é iniciada pelo beneficiário. O contrato zera o crédito antes da chamada externa e usa ReentrancyGuard nas operações de compra, aceite e retirada.

O manifesto local registra uma implantação efetivamente testada em cadeia Hardhat descartável. Uma implantação no seu próprio nó deve gerar um manifesto atualizado. Para Sepolia os campos de endereços permanecem nulos até o deploy autorizado. Consulte os endereços, o bloco inicial e os hashes de criação nos [manifestos](https://github.com/RapportTecnologia/Rapport-MetaReal-SmartContracts/tree/main/deployments). O frontend não solicita assinatura em Ethereum Mainnet.
