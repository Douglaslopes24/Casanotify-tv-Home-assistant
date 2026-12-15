# Segurança

## Como a TV se protege

- **Portas:** `8765` só identifica a TV (nome, versão, certificado) e não recebe senha nem comando. O resto passa pela `8766`, em HTTPS. Sem vínculo, só ficam abertos a identificação, a emissão de desafio e o pareamento inicial.
- **Primeiro vínculo:** exige um código de 6 dígitos gerado na própria TV e a comparação do SHA-256 do certificado. Depois disso, o celular e o HA aceitam apenas aquele certificado.
- **Comandos:** cada pedido leva uma prova HMAC-SHA256 feita com a chave do aparelho vinculado sobre um desafio de uso único. Pedidos repetidos, alterados ou expirados são recusados.
- **Papéis separados:** a chave do HA, a chave de controle e a chave de espelhamento têm permissões diferentes. Espelhamento só envia avisos (com limite de frequência); câmeras manuais e controle remoto exigem a chave de controle **e** a sessão da conta.
- **Conta:** um dono por TV. Senha com PBKDF2-HMAC-SHA256 (600 mil iterações), cinco tentativas erradas bloqueiam por cinco minutos. Sessão em cookie Secure/HttpOnly/SameSite=Strict com proteção CSRF, 30 min de inatividade e 12 h no máximo.
- **Dados guardados:** credenciais, câmeras e fila de avisos ficam cifrados com o Android Keystore. O histórico da TV é temporário (30 itens) e some ao parar o receptor.
- **Entrada de dados:** JSON estrito e limitado (tamanho, profundidade, campos duplicados, UTF-8 inválido), cotas por IP e prazos de leitura/escrita para conexões lentas.
- **Excluir conta (2.5.1):** `POST /auth/delete` só funciona com a chave de controle, sessão válida, token CSRF e a senha atual (com o mesmo bloqueio por tentativas).
- **Controle remoto:** o serviço de acessibilidade da TV é opcional e precisa ser ligado na própria TV. Ele só executa a lista fixa de comandos (setas, OK, voltar, início, volume, mudo, play/pause), no máximo 16 a cada 2 segundos, e não lê texto nem tira captura de tela.

## O que foi testado na 2.5.1

- 92 testes Java (autenticação, TLS real em loopback, ataques de repetição/adulteração, limites de rede, papéis das chaves, exclusão de conta).
- 124 testes Python da integração com Home Assistant 2026.9 e Python 3.14; Ruff sem apontamentos.
- Testes do painel (DOM) nos dois modos de transporte.
- APKs compilados com JDK 17 e SDK 36, assinados com o certificado original
  (`b132bd2e9d9dd5db7e338f0179b16c1a13eefd2e84e34ee93bfac063b57b48fc`) e conferidos por `android/tools/verify_apks.py`: permissões por edição, ausência do leitor de notificações nas edições TV e Controle, alinhamento e os dez MP3s.
- Varredura do repositório e do histórico Git: nenhum keystore, senha ou token.

## O que ainda não foi testado

Os testes rodam em computador, com a TV simulada. Ainda falta conferir em aparelho real: atualização por cima da versão anterior, sobreposição, foco do controle remoto, áudio, codecs das câmeras e os avisos com o app fechado em cada fabricante. Não houve auditoria independente.

## Avisos do Android

**Play Protect.** O aviso de "acesso a dados sensíveis" aparece em apps baixados fora da loja que pedem acesso às notificações. Só a edição **Celular** pede isso, porque é ela que encaminha as notificações que você escolher. TV e Controle não têm esse acesso. O app não tenta esconder a permissão nem desligar o Play Protect. Veja a [orientação do Google](https://developers.google.com/android/play-protect/warning-dev-guidance?hl=pt-br).

**Acesso às notificações negado.** É uma permissão especial do Android ([configurações restritas](https://support.google.com/android/answer/12623953?hl=pt-BR)). Sem ela o espelhamento não funciona, mas o Home Assistant continua mandando avisos para a TV normalmente.

## Reportar um problema

Abra uma issue em <https://github.com/Douglaslopes24/Casanotify-tv-Home-assistant/issues>. Não publique senhas, códigos de vínculo, chaves do HA nem imagens das câmeras.
