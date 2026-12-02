# CasaNotify 2.5.0 / integração 2.3.0 — estado e validação

## Revisão 2.5.1 (código, 01/12/2026)

Esta revisão está **somente no código-fonte** (versionCode 12). Os APKs não foram
compilados porque o ambiente de trabalho não tem Android SDK nem rede para baixar
dependências; os instaladores assinados continuam sendo os da 2.5.0.

Alterações: ícone, abertura animada e banner novos; páginas **Permissões e conexão** e
**Sobre**; **Excluir conta** (`POST /auth/delete`, senha obrigatória, revoga as chaves de
controle); descarte da chave revogada com novo pareamento por código; mensagem do receptor
corrigida; versão 2.5.1 em build, mDNS, `/api/status` e rodapés.

Evidências desta revisão:

- 92 testes Java aprovados (JDK 21 local, com `json.jar`/Conscrypt de teste): inclui a
  confirmação de senha sem manter sessão, a rota `/auth/delete` liberada só por POST no
  controle e a remoção da chave revogada preservando a identidade da TV.
- Chromium: cadastro, edição/upload de PNG, 11 páginas em claro/escuro a 390 px (inclui
  Permissões e Sobre), exclusão de conta com senha errada e certa, sem erro JavaScript nem
  rolagem horizontal. O receptor foi simulado (`android/tests/mock-receiver.cjs`).
- As classes que dependem do Android (`ApiController`, `ControlActivity`, `ControlSession`,
  `MainActivity`, `PhoneActivity`) passaram apenas por conferência de sintaxe com `javac`
  sem `android.jar`; os recursos XML (ícone, abertura, tema) foram verificados como XML
  válido. **Nada disso substitui compilar com o SDK 36.**

Não executados nesta revisão: compilação e assinatura dos APKs, `verify_apks.py`,
`panel.dom.cjs` (jsdom indisponível), testes Python/Home Assistant, e qualquer teste em
TV ou celular reais. Rode `build_apk.py` e `verify_apks.py` (comandos em
`android/README.md`) e instale em um aparelho antes de publicar.

---

## Estado da 2.5.0

Código e APKs preparados nesta conversa, com conferência final dos APKs em
14/10/2026 UTC. Este relatório não confirma publicação final no ramo main.

## Alterações

- Início com Criar aviso, Aparência, Controle remoto e Atividades; menu ⋮ para
  Home Assistant, Personalização, Conta e conexões e os demais ajustes.
- Câmera manual RTSP independente dos avisos, com vídeo e botão Liberar.
- Media3 1.11.1, seleção de decodificador automático/hardware/software,
  transporte TCP/automático e buffer limitado. O codec/perfil precisa ser
  suportado pela TV; não há transcodificação ou instalação de codecs.
- Controle pelo vínculo e sessão CasaNotify já existentes, com comandos
  limitados e serviço de acessibilidade opcional autorizado na própria TV.
- Som 1 a Som 16 preservando os IDs e os dez MP3s fornecidos.
- Proteções de rede da 2.4.1, 37 entidades, conta, vínculos, assinatura,
  descoberta e continuidade dos avisos preservados. VPN continua desativada.

## Evidências locais

- 90 testes Java aprovados: incluem autenticação, TLS, limites de rede,
  escopos de câmera/controle, limite de comandos e opções RTSP.
- 124 testes Python aprovados com Home Assistant 2026.9.3 e Python 3.14.8;
  análise Ruff aprovada. Incluem os novos parâmetros de vídeo do HA.
- Testes DOM aprovados nos modos comum e canal nativo simulado, com rede
  WebView bloqueada no teste do canal.
- Chromium: cadastro, upload/edição de PNG e nove páginas em claro/escuro
  a 390 px, sem erro JavaScript nem rolagem horizontal. Receptor simulado.
- Três APKs 2.5.0/versionCode 11, mínimo Android 8/API 26 e alvo API 35;
  assinatura v2/v3, certificado original, alinhamento, permissões e classes
  de cada edição verificados. Compilação manual com JDK 17 e SDK 36.
- Os dez MP3s originais mantêm seus SHA-256 e são empacotados sem compressão.
- Dependências de execução verificadas contra os 21 SHA-256 do lockfile.

Certificado original de assinatura, SHA-256:
`b132bd2e9d9dd5db7e338f0179b16c1a13eefd2e84e34ee93bfac063b57b48fc`.

## O que ainda exige aparelho físico

Não houve teste desta versão em TV, celular ou câmera reais. Permanecem
pendentes instalação/atualização, WebView Android, sobreposição, foco/setas
do controle, volume, reprodução dos codecs/perfis reais e continuidade em
segundo plano sob as restrições do fabricante. Forçar parada exige reabrir o
aplicativo. O controle não liga uma TV desligada. Não há aprovação do Play
Protect nem garantia de ausência de vulnerabilidades.

Os testes de segurança ocorreram no código e em processos locais; não houve
ataque à rede do usuário ou a terceiros. Publicação final no GitHub deve ser
conferida antes de anunciar links de uma nova versão.
