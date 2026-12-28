// A janelinha do login com o Google: o Edge (ou o Chrome) do próprio computador, sem abas,
// aberto por cima do app. O Google só aceita login num navegador de verdade; aqui ele é um,
// num processo separado: o app não vê o que se digita nela, só recebe o código no fim.
// O perfil é só do login, guardado na pasta do app: por ele o app consegue escolher o lugar
// da janela e fechá-la, e a conta usada uma vez aparece pronta na próxima.
const { spawn, execFile } = require('child_process');
const fs = require('fs');
const path = require('path');

const Largura = 500;
const Altura = 700;

function navegador() {
  const pastas = [process.env['ProgramFiles(x86)'], process.env.ProgramFiles, process.env.LOCALAPPDATA].filter(Boolean);
  const programas = ['Microsoft/Edge/Application/msedge.exe', 'Google/Chrome/Application/chrome.exe'];
  return programas.flatMap((p) => pastas.map((pasta) => path.join(pasta, p))).find((p) => fs.existsSync(p)) ?? null;
}

/**
 * Abre `url` centralizada sobre `area` ({ x, y, width, height }, em pontos da tela).
 * `aoFalhar` avisa que não há navegador ou que ele não abriu: use o navegador padrão.
 * Devolve `fechar()`.
 */
function abrirJanelaLogin({ url, perfil, area, aoFalhar }) {
  const programa = navegador();
  if (!programa) {
    aoFalhar();
    return { fechar() {} };
  }
  const x = Math.max(0, Math.round(area.x + (area.width - Largura) / 2));
  const y = Math.max(0, Math.round(area.y + (area.height - Altura) / 2));
  const processo = spawn(
    programa,
    [
      `--app=${url}`,
      `--user-data-dir=${perfil}`,
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-mode',
      // Sem isto o Edge entra com a conta Microsoft do Windows e cobre o login com um aviso.
      '--disable-sync',
      '--allow-browser-signin=false',
      '--disable-features=msImplicitSignin',
      `--window-size=${Largura},${Altura}`,
      `--window-position=${x},${y}`,
    ],
    { stdio: 'ignore' }
  );
  let vivo = true;
  processo.once('error', () => {
    vivo = false;
    aoFalhar();
  });
  processo.once('exit', () => (vivo = false));
  return {
    // A janela some na hora; o processo guarda a conta e sai logo depois. Se não sair, encerra.
    // Só este processo: o navegador que a pessoa usa é outro, com outro perfil.
    fechar() {
      if (!vivo) return;
      const pid = String(processo.pid);
      execFile('taskkill', ['/PID', pid], () => {});
      setTimeout(() => vivo && execFile('taskkill', ['/PID', pid, '/T', '/F'], () => {}), 10000);
    },
  };
}

module.exports = { abrirJanelaLogin };
