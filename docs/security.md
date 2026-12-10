# Modelo de segurança

| Fronteira | Proteção implementada | Limitação operacional |
| --- | --- | --- |
| Simulação no navegador | Estado separado por modo, identificadores SIM, guarda contra saldo insuficiente, Web Locks quando disponível | O usuário controla o armazenamento local e pode alterá-lo ou apagá-lo |
| Carteira | Checagem de conta, rede, bytecode, simulação e recibo | Um RPC indisponível ou uma troca de conta pode interromper a navegação |
| Lote e contratação | Preço exato, titularidade, papéis, validade, lote único e fechamento de concorrentes | O administrador controla condições de oferta e credenciamento |
| Pagamentos | Créditos por beneficiário, efeitos antes da interação, guarda contra reentrada e emissão atômica | O pagamento não depende da entrega física |
| Metadados e arquivos | Hash canônico, URI pública e exportação local | URLs dependem do publicador e o projeto integral precisa de cópia |
| Publicação | Jobs com permissões distintas, validação de submódulos e build a partir de main | Mudanças de workflows e dependências exigem revisão |
| Analytics | Google tag institucional G-MRDTQXT5RY assíncrona, sem eventos personalizados de carteira ou projetos | Requisições ao Google e cookies conforme configuração da propriedade; bloqueadores podem impedir a medição |

Os testes cobrem permissões, concorrência, pagamentos e reversões. O teste da guarda de reentrada verifica nos artefatos compilados os três pontos de interação protegidos. O MVP carece de auditoria independente. A validação local de interface não concede autoridade. Os segredos de Sepolia pertencem ao ambiente de implantação. Só dados públicos entram no bundle Vite.
