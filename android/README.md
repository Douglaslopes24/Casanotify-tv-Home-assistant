# Apps Android

Três edições saem do mesmo código, todas com o pacote `br.com.casanotify.tv`:

| Edição | Pastas usadas | O que faz |
|---|---|---|
| `tv` | `app/src/main` + `app/src/tv` | Receptor: servidor HTTPS local, sobreposição, sons, câmera, controle por acessibilidade |
| `control` | `main` + `companion` + `control` | Controle no celular (painel em WebView) |
| `phone` | `main` + `companion` + `phone` | Controle + espelhamento das notificações do celular |

O leitor de notificações (`PhoneNotificationService` e afins) só existe em `app/src/phone`, então não entra nos APKs TV e Controle. Os sons e o banner ficam em `app/src/tv`, porque só a TV os usa.

Para rodar o Android Lint: `gradle lintTvRelease lintControlRelease lintPhoneRelease` (precisa de `local.properties` com `sdk.dir`).

## Compilar

Precisa de JDK 17, Android SDK Platform 36 e Build Tools 36.0.0. Na pasta `android`:

```sh
python3 tools/build_apk.py --variant tv      --sdk ~/Android/Sdk --jdk /usr/lib/jvm/java-17-openjdk-amd64 --signing-properties ~/casanotify-privado/keystore.properties
python3 tools/build_apk.py --variant control --sdk ~/Android/Sdk --jdk /usr/lib/jvm/java-17-openjdk-amd64 --signing-properties ~/casanotify-privado/keystore.properties
python3 tools/build_apk.py --variant phone   --sdk ~/Android/Sdk --jdk /usr/lib/jvm/java-17-openjdk-amd64 --signing-properties ~/casanotify-privado/keystore.properties
```

Os APKs saem em `android/build/`. O `storeFile` do `keystore.properties` é relativo à pasta desse arquivo.

**A chave de assinatura não fica no repositório.** Guarde o keystore e o `keystore.properties` fora daqui. Sem a chave original o script gera outra, e o APK resultante não instala por cima da versão já instalada.

O build passa pelo R8 (regras em `app/proguard-rules.pro`), que remove o código das bibliotecas que o app não usa. O código do app fica inteiro, sem ofuscação. Use `--no-shrink` para gerar sem o R8. O Media3 1.11.1 e suas dependências são baixados do Maven e conferidos pelo SHA-256 de `runtime-deps.lock.json`. Use `--dependency-cache /pasta` para reaproveitar os arquivos. O projeto Gradle também abre no Android Studio (variantes `tvRelease`, `controlRelease`, `phoneRelease`), mas os APKs publicados são feitos pelo script.

## Testes

Na raiz do repositório:

```sh
python3 android/tools/test_core.py --jdk /usr/lib/jvm/java-17-openjdk-amd64 --libs /pasta/com/jars
```

A pasta de JARs precisa de `junit.jar` (4.13.2), `hamcrest.jar` (core 1.3), `json.jar` (org.json 20240303) e `conscrypt.jar` (conscrypt-openjdk-uber 2.5.2). São só para teste.

Painel (DOM e, opcionalmente, navegador):

```sh
cd android/tests
npm ci
npm test
npx playwright install chromium --only-shell && npm run test:browser
```

Conferência dos APKs assinados (permissões, componentes, classes por edição, versão, alinhamento, sons e certificado):

```sh
python3 android/tools/verify_apks.py --build-tools ~/Android/Sdk/build-tools/36.0.0 --jdk /usr/lib/jvm/java-17-openjdk-amd64 \
  --tv android/build/CasaNotify-TV-2.5.1.apk \
  --control android/build/CasaNotify-Controle-2.5.1.apk \
  --phone android/build/CasaNotify-Celular-2.5.1.apk \
  --expected-certificate b132bd2e9d9dd5db7e338f0179b16c1a13eefd2e84e34ee93bfac063b57b48fc
```

## Publicar uma versão

1. Troque o número da versão em todos os lugares (`grep -rn 2.5.1 android --exclude-dir=build --exclude-dir=node_modules`) e aumente o `versionCode` em `app/build.gradle`, `tools/build_apk.py` e `tools/verify_apks.py`.
2. Compile as três edições com a chave original e rode `verify_apks.py`.
3. Copie os APKs para `downloads/`, apague os da versão anterior e atualize `downloads/SHA256SUMS`.
4. Atualize o `CHANGELOG.md` e o README.

A API está descrita em [API.md](API.md).
