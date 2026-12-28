// O SindiHoje Contador para Windows, só com números: no mesmo molde do SindiHoje Consultor
// (consultor.config.js), inclusive no nome "Contador SindiHoje" por dentro.
const { build } = require('./package.json');

module.exports = {
  ...build,
  appId: 'com.sindihoje.contador.desktop',
  productName: 'Contador SindiHoje',
  extraMetadata: {
    name: 'sindihoje-contador-desktop',
    productName: 'Contador SindiHoje',
    description: 'SindiHoje Contador',
    edicao: 'contador',
  },
  directories: { ...build.directories, output: 'dist-contador' },
  files: build.files.map((f) => (f === 'icon.png' ? 'icon-contador.png' : f)),
  win: { ...build.win, icon: 'build/icon-contador.ico' },
  nsis: {
    ...build.nsis,
    shortcutName: 'SindiHoje Contador',
    uninstallDisplayName: 'SindiHoje Contador ${version}',
    artifactName: 'SindiHoje-Contador-Setup-${version}.${ext}',
    installerIcon: 'build/icon-contador.ico',
    uninstallerIcon: 'build/icon-contador.ico',
    installerHeaderIcon: 'build/icon-contador.ico',
  },
  // O canal dá o nome do arquivo da versão no Release: contador.yml, ao lado do latest.yml.
  publish: build.publish.map((p) => ({ ...p, channel: 'contador' })),
};
