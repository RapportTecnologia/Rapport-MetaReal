# Decisões arquitetônicas do MVP

| Decisão | Motivação | Consequência |
| --- | --- | --- |
| Aplicação estática com HashRouter | Operar em GitHub Pages e suportar recarga de rotas | O URL conserva o subcaminho da raiz e as rotas começam por # |
| Três repositórios com gitlinks | Versionar ciclos de frontend e contratos independentemente | A raiz trava uma combinação verificável |
| Simulação inicial e modo Low | Permitir uso sem extensão e em computadores modestos | A GPU é opcional para toda a jornada comercial |
| CSS próprio e Wagmi Core | Carregar os módulos usados pela aplicação estática | O estilo e o ciclo de conexão são controlados diretamente pelo frontend |
| ERC-721 de emissão restrita e propostas pagas em wei | Demonstrar compra, contratação e rastreabilidade | Contratos limitados a redes de teste e certificados intransferíveis |
| Hash Keccak-256 e JSON exportável | Comparar um projeto fora da cadeia com a contratação | O titular precisa guardar uma cópia do projeto |
| Branch gh-pages com os arquivos compilados | Tornar a versão publicada inspecionável e reproduzível | Cada atualização preserva o histórico do build |
