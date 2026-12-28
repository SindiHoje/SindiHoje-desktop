# SindiHoje para Windows

O app do [SindiHoje](https://sindihoje.expo.app) para Windows: uma janela própria, com o
navegador embutido (Electron), que abre o SindiHoje publicado.

**Baixar:** [última versão](https://github.com/SindiHoje/SindiHoje-desktop/releases/latest)
(arquivo `SindiHoje-Setup-….exe`).

- As telas e funções chegam com o site, a cada versão, com o aviso para recarregar.
- O próprio app se atualiza sozinho por estes Releases: baixa em segundo plano e o
  SindiHoje mostra o aviso para reiniciar (ou instala ao fechar o app).
- O login com o Google abre numa janelinha do Edge ou do Chrome por cima do app (`janela-login.js`).

**Instalador com as telas do app** (`instalador/`): o `SindiHoje-Instalador.exe` (~1 MB) que a
página de download oferece. Abre as telas do SindiHoje num WebView2, baixa daqui o
`SindiHoje-Setup-….exe` da última versão, confere o SHA-512 e instala em silêncio. Compila com
o .NET Framework que já vem no Windows: `instalador/compilar.ps1`.

**SindiHoje Consultor** (`consultor.config.js`): o app dos consultores, com o mesmo código e no
mesmo Release. Abre `sindihoje.expo.app/consultor`, tem ícone, pasta e dados próprios e se
atualiza pelo `consultor.yml`. Todos podem ficar instalados e abertos ao mesmo tempo.

Cada push na `main` gera e publica uma versão nova (`.github/workflows/publicar.yml`).
**SindiHoje Contador** (`contador.config.js`): a área do contador, só com números, no mesmo molde.
Abre `sindihoje.expo.app/contador` e se atualiza pelo `contador.yml`. O ícone sai de
`scripts/icone-contador.py`.

Para testar localmente: `npm ci` e `npm start` (o do consultor, com `SINDIHOJE_EDICAO=consultor`; o do contador, com `contador`).
