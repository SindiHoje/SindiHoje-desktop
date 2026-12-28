# -Edicao consultor ou contador faz o de cada um (SindiHoje-Consultor-Instalador.exe, SindiHoje-Contador-Instalador.exe).
param([ValidateSet('sindico', 'consultor', 'contador')][string]$Edicao = 'sindico')
# Compila o instalador com o csc do .NET Framework 4.8, que já vem no Windows: nada a instalar.
# Sai em instalador\dist\SindiHoje-Instalador.exe, com as bibliotecas e as telas dentro.
$ErrorActionPreference = 'Stop'
$saida = @{ sindico = 'SindiHoje-Instalador.exe'; consultor = 'SindiHoje-Consultor-Instalador.exe'; contador = 'SindiHoje-Contador-Instalador.exe' }[$Edicao]
$icone = if ($Edicao -eq 'sindico') { 'icon.ico' } else { "icon-$Edicao.ico" }
$definir = if ($Edicao -eq 'sindico') { @() } else { @("/define:$($Edicao.ToUpper())") }
Push-Location $PSScriptRoot
try {
  $csc = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
  New-Item -ItemType Directory -Force dist | Out-Null
  $recursos = @()
  foreach ($f in Get-ChildItem lib -Filter *.dll) { $recursos += "/resource:lib\$($f.Name),lib/$($f.Name)" }
  foreach ($f in Get-ChildItem ui -File) { $recursos += "/resource:ui\$($f.Name),ui/$($f.Name)" }
  & $csc /nologo /target:winexe /platform:x64 /optimize+ $definir "/out:dist\$saida" `
    "/win32icon:..\build\$icone" /win32manifest:app.manifest `
    /reference:lib\Microsoft.Web.WebView2.Core.dll /reference:lib\Microsoft.Web.WebView2.WinForms.dll `
    /reference:System.Windows.Forms.dll /reference:System.Drawing.dll `
    $recursos Programa.cs
  if ($LASTEXITCODE -ne 0) { throw "csc falhou ($LASTEXITCODE)" }
  Get-Item "dist\$saida" | Select-Object Name, Length
} finally {
  # Volta à pasta de antes: no workflow, o passo continua na raiz do repositório.
  Pop-Location
}
