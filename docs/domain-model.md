# Domínio e regras geométricas

```mermaid
erDiagram
  EMPREENDIMENTO ||--o{ LOTE : contem
  LOTE ||--o{ PROJETO : admite
  PROJETO ||--o{ PEDIDO : identifica
  PEDIDO ||--o{ PROPOSTA : recebe
  CONSTRUTORA ||--o{ PROPOSTA : oferece
  PROPOSTA ||--o| CERTIFICADO_PROJETO : gera
  LOTE ||--o| CERTIFICADO_LOTE : gera
```

IDs de lote entre 1 e 20 representam Eusébio e entre 21 e 40 representam Aquiraz. São identificadores globais dos tokens. Os nomes de quadras e os números locais se repetem nos dois empreendimentos. Os estados disponível, selecionado, em negociação, adquirido por terceiro e adquirido pelo usuário têm rótulos textuais. No modo Ethereum, a disponibilidade e a titularidade são lidas do marketplace.

As cinco áreas de referência são 120, 160, 220, 260 e 180 m². A área construída é largura × profundidade × pavimentos. As configurações de catálogo reproduzem exatamente as áreas de referência. As dimensões editadas têm uma casa decimal e a apresentação da área usa centésimos de m². As regras verificam recuos frontal de 5 m, traseiro de 3 m e laterais de 1,5 m. Garagem, área gourmet, piscina e varanda usam faixas complementares da planta com simetria ajustada. A ocupação máxima ilustrativa é 60%. A configuração duplex aceita dois pavimentos.

A validação é retangular. Ela não executa simulação estrutural, dimensionamento de instalações, verificação de circulação interna ou aprovação municipal. As peças visuais vinculam sua geometria a um grupo da tabela de orçamento. Porta, janela e cor alteram a aparência e estão incluídas no preço-base. Piscina, carregador e automação têm preços próprios.

```mermaid
stateDiagram-v2
  [*] --> REQUESTED
  REQUESTED --> QUOTED
  REQUESTED --> CANCELLED
  QUOTED --> ACCEPTED
  QUOTED --> REJECTED
  QUOTED --> EXPIRED
  QUOTED --> CANCELLED
```

Um aceite fecha o pedido. A substituição ou o cancelamento do pedido invalida as propostas abertas. O contrato compara a validade com o timestamp do bloco no instante do aceite.
