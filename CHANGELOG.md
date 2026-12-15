# Histórico de versões

## 2.5.1 — apps (integração HA continua 2.3.0)

- Ícone, abertura animada e banner novos (fonte em `android/branding/logo.svg`).
- Configurações ganharam as páginas **Permissões e conexão** e **Sobre**.
- **Excluir conta** em Segurança, com senha. Nova rota `POST /auth/delete`: revoga as chaves de controle e apaga a conta local; o vínculo do HA fica intacto.
- Quando a TV revoga o celular, o app descarta só a chave antiga e pede um novo código.
- Links do app e da integração apontam para este repositório.
- APKs bem menores: TV de 3,5 MB para 1,2 MB; Controle e Celular de 3,5 MB para 0,6 MB. O build passou a usar o R8, que tira das bibliotecas o código que o app não usa, e os sons e o banner ficaram só na edição TV, a única que usa.
- Android Lint sem erros nas três edições: TV declara que não precisa de tela de toque (exigência do Google TV) e a animação de busca da TV no celular não cria objetos a cada quadro.
- Projeto Gradle volta a compilar no Android Studio (faltava `android.useAndroidX=true`).
- versionCode 12, mesma assinatura. APKs compilados e verificados.

## 2.5.0 — apps / integração HA 2.3.0

- Tela inicial: Criar aviso, Aparência, Controle remoto e Atividades. O resto foi para o menu ⋮.
- Controle remoto usando o vínculo CasaNotify já existente, via serviço de acessibilidade opcional na TV.
- Câmera RTSP manual em janela própria, com botão Liberar, separada da fila de avisos.
- Media3 1.11.1: mais formatos RTP, escolha de decodificador, transporte TCP/automático e buffer ajustável.
- Toques renomeados para Som 1 a Som 16 (IDs antigos continuam valendo).
- versionCode 11.

## 2.4.1 — apps / integração HA 2.2.1

- O HA só aceita um novo IP da TV depois que ela prova a identidade com o certificado e a chave já aprovados (anúncio mDNS falso não troca mais o endereço).
- Limites por IP e prazos de conexão contra clientes lentos.
- JSON estrito e limitado; respostas comprimidas recusadas.

## 2.4.0 — apps / integração HA 2.2.0

- Controle remoto Android TV (setas, OK, voltar, volume, mídia).
- Serviço contínuo no celular para enviar avisos com o app fechado, com fila cifrada.
- Câmeras disparadas pelo HA a partir de uma entidade `camera.*`.
- Opção de VPN escondida e desativada.

## 2.3.0 — apps

- Descoberta automática da TV e recuperação do IP.
- "Manter conectado" sem guardar a senha.
- Avisos do celular independentes da tela do app.

## 2.2.0 — apps / integração HA 2.1.0

- API 3: cada comando assinado com HMAC e desafio de uso único.
- Chave própria por controle, com aprovação na TV.
- Painel saiu do navegador; ajustes só pelo app.
- Dez toques novos (16 no total).

## 2.1.0

- App Controle no celular com cadastro, login e ajustes. Login só com usuário e senha (sem TOTP).
- Três edições: TV, Controle e Celular.

## 2.0.x

- HTTPS com certificado por TV, conta local, câmeras RTSP, personalização, espelhamento do celular e integração HA com 37 entidades.
- 2.0.1 corrigiu a chave HTTPS no Android Keystore e o teste HTTPS no CI.

## 1.1.0

- Primeira integração HA, descoberta mDNS e 32 entidades, ainda por HTTP.
