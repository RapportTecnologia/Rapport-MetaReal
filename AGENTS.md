# Rapport MetaReal

O projeto raiz coordena os repositórios independentes frontend e smartcontracts. O main guarda gitlinks no modo 160000. Clone com submódulos e use Node 22 LTS.

Execute npm run bootstrap, npm run validate e confira o deploy em .github/workflows/deploy-pages.yml. O frontend sempre deve compilar para /Rapport-MetaReal/. O índice e os recursos estáticos ficam diretamente na raiz de gh-pages. O workflow recupera os commits fixados, executa os testes, grava o build na branch sem force push e solicita a publicação nativa a partir de gh-pages. Confira o SHA público em version.json.

Faça alterações nos submódulos em branches próprias, publique cada referência e depois atualize os gitlinks na raiz. Use commits convencionais, issues e PRs. Preserve as permissões mínimas nos jobs. Deploys Sepolia são manuais. Nunca inclua chaves, .env ou dados imobiliários reais.
