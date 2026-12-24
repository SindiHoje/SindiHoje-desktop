// O SindiHoje Consultor para Windows: o mesmo código e o mesmo Release do SindiHoje, com nome,
// ícone, pasta, dados e atualização próprios (npm run dist:consultor).
//
// O programa se chama "Consultor SindiHoje" por dentro (pasta e .exe) de propósito: ao atualizar,
// o instalador do SindiHoje fecha tudo o que roda de uma pasta que comece por "…\\SindiHoje".
// O que a pessoa vê (atalhos, janela e lista de programas) é sempre "SindiHoje Consultor".
const { build } = require('./package.json');

module.exports = {
  ...build,
  appId: 'com.sindihoje.consultor.desktop',
  productName: 'Consultor SindiHoje',
  extraMetadata: {
    name: 'sindihoje-consultor-desktop',
    productName: 'Consultor SindiHoje',
    description: 'SindiHoje Consultor',
    edicao: 'consultor',
  },
  directories: { ...build.directories, output: 'dist-consultor' },
  files: build.files.map((f) => (f === 'icon.png' ? 'icon-consultor.png' : f)),
  win: { ...build.win, icon: 'build/icon-consultor.ico' },
  nsis: {
    ...build.nsis,
    shortcutName: 'SindiHoje Consultor',
    uninstallDisplayName: 'SindiHoje Consultor ${version}',
    artifactName: 'SindiHoje-Consultor-Setup-${version}.${ext}',
    installerIcon: 'build/icon-consultor.ico',
    uninstallerIcon: 'build/icon-consultor.ico',
    installerHeaderIcon: 'build/icon-consultor.ico',
  },
  // O canal dá o nome do arquivo da versão no Release: consultor.yml, ao lado do latest.yml.
  publish: build.publish.map((p) => ({ ...p, channel: 'consultor' })),
};
