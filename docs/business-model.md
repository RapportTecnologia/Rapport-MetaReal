# Jornada comercial

MetaReal Eusébio Garden e MetaReal Aquiraz Ocean Village são empreendimentos fictícios com vinte terrenos iniciais cada. Os valores ilustrativos começam em R$ 540.000 e R$ 620.000. A localização regional dá contexto ao exercício. O catálogo, as condições de construção e os valores em ETH de teste são independentes de imóveis e negociações reais.

A simulação começa com 1 ETH fictício. Ao comprar um terreno, o visitante recebe o certificado Land. A configuração da residência define uma quantidade de metros quadrados, um padrão de acabamento e anexos. A proposta de cada construtora incide sobre a obra com contingência. O terreno já adquirido fica fora do valor de contratação. A aceitação encerra as outras propostas e emite o certificado Project.

O orçamento usa inteiros em centavos. O subtotal parte de R$ 2.200/m², soma a diferença pelo acabamento e acrescenta os itens escolhidos uma vez. A reserva corresponde à porcentagem da obra, arredondada ao centavo. O investimento total inclui obra, reserva e valor ilustrativo do lote. Os preços dos fornecedores em src/data/prices.json são fictícios e editáveis. A unidade de pagamento Ethereum é o wei. Não há conversão BRL/ETH nem oráculo.

## Aquisição

```mermaid
flowchart TD
  L[Selecionar lote] --> A{Disponível}
  A -->|Sim| R[Revisar valor]
  R --> C[Confirmar compra]
  C --> P[Creditar tesouraria]
  P --> N[Emitir Land NFT]
  A -->|Não| V[Voltar ao mapa]
```

## Contratação

```mermaid
flowchart TD
  D[Validar configuração] --> O[Calcular orçamento]
  O --> S[Solicitar propostas]
  S --> Q[Receber cotações]
  Q --> E{Escolha do titular}
  E -->|Recusar| Q
  E -->|Aceitar| C[Creditar construtora]
  C --> N[Emitir Project NFT]
```
