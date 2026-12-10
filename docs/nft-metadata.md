# Certificados, metadados e integridade

Os lotes têm metadados ERC-721 individuais em metadata/lot-1.json até metadata/lot-40.json. O Project NFT aponta para metadata/project.json ou para uma URI pública escolhida pela construtora autorizada. Os dados específicos da contratação ficam no registro do contrato. As imagens WebP são maquetes originais distribuídas com o frontend e carregam pelo caminho do site. As fontes usadas na página são distribuídas sob suas licenças originais.

## Conferir um projeto

1. No configurador, exporte o JSON. O objeto contém schemaVersion 1, o ID do lote, dimensões, opções arquitetônicas e a contingência.
2. A validação Zod rejeita campos extras, dados incompatíveis e valores fora dos limites. As chaves de cada objeto são ordenadas lexicograficamente. Arrays preservam a ordem. JSON.stringify serializa sem espaços. UTF-8 define os bytes.
3. Keccak-256 produz o bytes32 usado na solicitação e gravado no certificado. Nomes de rascunho e identificadores locais ficam fora do hash.
4. Em outro navegador, importe o arquivo no mesmo lote e informe o hash esperado na seção de integridade. Uma diferença indica que os dados divergem.

Disponibilidade depende do servidor entregar a URI. Integridade permite comparar os bytes com o hash. Persistência requer retenção do conteúdo. Uma URI HTTPS pode ser atualizada ou removida pelo publicador. O hash não permite recuperar o JSON original após a perda das cópias. Publique em redes de teste apenas URLs persistentes que possam ser acessadas pelos participantes.
