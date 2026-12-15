# CasaNotify TV

Avisos na tela da Android TV, enviados pelo Home Assistant ou pelo celular. A TV mostra o aviso por cima do que estiver passando, com som, ícone, imagem ou câmera.

**Apps 2.5.1 · Integração HA 2.3.0 · Android 8+ · Home Assistant 2026.9+**

## Downloads

| Arquivo | Onde instalar |
|---|---|
| [CasaNotify-TV-2.5.1.apk](downloads/CasaNotify-TV-2.5.1.apk) | TV ou TV Box Android (recebe os avisos) |
| [CasaNotify-Celular-2.5.1.apk](downloads/CasaNotify-Celular-2.5.1.apk) | Celular: controle da TV + envio das notificações do celular |
| [CasaNotify-Controle-2.5.1.apk](downloads/CasaNotify-Controle-2.5.1.apk) | Celular: só o controle, sem ler notificações |
| [CasaNotify-TV-Integracao-HA-2.3.0.zip](downloads/CasaNotify-TV-Integracao-HA-2.3.0.zip) | Home Assistant (instalação manual) |

Os hashes SHA-256 estão em [downloads/SHA256SUMS](downloads/SHA256SUMS). No celular, instale **Celular** ou **Controle** — não os dois, porque usam o mesmo pacote.

Quem já usa uma versão anterior pode instalar por cima, sem apagar os dados. Conta, vínculos, certificado da TV e entidades do HA continuam iguais.

Passo a passo completo: [docs/INSTALACAO.md](docs/INSTALACAO.md).

## O que tem na 2.5.1

- Ícone, abertura e banner novos.
- Páginas **Permissões e conexão** e **Sobre** nas configurações.
- **Excluir conta** (pede a senha). Remove a conta e as chaves de controle; não mexe no Home Assistant.
- Se a TV revogar o celular, o app descarta a chave antiga e pede um novo código, em vez de ficar travado.

Da 2.5.0 continuam: controle remoto pelo próprio vínculo CasaNotify, câmera RTSP manual em janela separada, Media3 para mais formatos de vídeo e os toques Som 1 a Som 16. Histórico completo no [CHANGELOG](CHANGELOG.md).

## Home Assistant

1. No HACS, abra **Repositórios personalizados**, adicione `https://github.com/Douglaslopes24/Casanotify-tv-Home-assistant` na categoria **Integração**, baixe **CasaNotify TV** e reinicie o HA. (Ou extraia o ZIP em `/config/custom_components/casanotify_tv`.)
2. Em **Configurações → Dispositivos e serviços**, a TV deve aparecer sozinha. Se não aparecer, adicione **CasaNotify TV** e informe o IP da TV e a porta `8765`.
3. Compare o SHA-256 mostrado no HA com o da TV (**Perfil → Identificação segura da TV**). Só confirme se forem iguais.
4. Na TV, gere o código em **Vincular Home Assistant** e digite no HA.

Não precisa criar conta no app para usar o HA. Cada TV ganha 37 entidades:

| Tipo | Qtd. | Para que serve |
|---|---:|---|
| Notificação | 1 | Avisos |
| Botão | 2 | Testar; limpar |
| Interruptor | 7 | Pausa; início automático; silêncio; som; voz; progresso; animação inicial |
| Seleção | 7 | Paleta; posição; ícone; animação; toque; fundo; tema |
| Número | 7 | Duração; largura; fonte; opacidade; cantos; margem; volume |
| Texto | 4 | Nome da TV e três cores |
| Horário | 2 | Início e fim do silêncio |
| Sensor binário | 5 | Conexão; sobreposição; aviso ativo; silêncio; VPN |
| Sensor | 2 | Fila e versão |

Ações disponíveis: `notify.send_message` (texto simples), `casanotify_tv.send_notification` (com aparência e som) e `casanotify_tv.send_camera_notification` (mostra uma `camera.*` do HA). Veja os [exemplos](docs/EXEMPLOS.md) e as [automações prontas](docs/automacoes/).

## Segurança

- Tudo fica na rede local. Não há servidor externo, anúncio nem telemetria.
- O celular e o HA falam com a TV por HTTPS (porta `8766`) e conferem o certificado aprovado no primeiro vínculo.
- Cada comando é assinado (HMAC-SHA256) com a chave do aparelho vinculado e um desafio de uso único — comando repetido ou alterado é recusado.
- Senha guardada com PBKDF2 (600 mil iterações); segredos cifrados no Android Keystore; 5 erros de senha bloqueiam o login por 5 minutos.
- A chave do espelhamento do celular só envia avisos: não controla a TV nem as câmeras.
- O repositório não tem chave de assinatura nem senhas.

Não exponha a TV direto para a Internet. RTSP normalmente não é criptografado, então use câmeras numa rede confiável. Detalhes, testes e limites em [docs/SEGURANCA.md](docs/SEGURANCA.md).

## Limitações

- Precisa de Android TV / Google TV / TV Box Android. Samsung (Tizen) e LG (webOS) não rodam APK.
- O Play Protect pode avisar na instalação da edição **Celular**, porque ela lê notificações. TV e Controle não pedem esse acesso.
- Forçar parada ou economia de bateria agressiva do fabricante pode interromper os avisos do celular.
- O vídeo da câmera depende dos codecs da TV; H.264 é o mais compatível.

## Código

- `android/` — apps (Java + painel em HTML/JS). Compilação e testes em [android/README.md](android/README.md). API em [android/API.md](android/API.md).
- `custom_components/casanotify_tv/` — integração do Home Assistant.
- `tests/` — testes da integração (`pytest`).

Projeto independente, sem ligação oficial com Home Assistant, HACS ou Google. Licença MIT; bibliotecas de terceiros em [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
