param(
    [Parameter(Mandatory=$true)][string]$BuildTools,
    [Parameter(Mandatory=$true)][string]$AndroidJar,
    [Parameter(Mandatory=$true)][string]$KeyStore,
    [Parameter(Mandatory=$true)][string]$WorkDir
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$src = Join-Path $root 'android-app'
$stage = Join-Path $WorkDir ([guid]::NewGuid().ToString())
$classes = Join-Path $stage 'classes'
New-Item -ItemType Directory -Force $classes | Out-Null
function Invoke-Checked($exe,[string[]]$arguments) {
    & $exe @arguments
    if ($LASTEXITCODE) { throw "Failed: $exe ($LASTEXITCODE)" }
}
Push-Location $stage
try {
    Invoke-Checked "$BuildTools/aapt2.exe" @('compile','--dir',"$src/res",'-o','resources.zip')
    Invoke-Checked "$BuildTools/aapt2.exe" @('link','--manifest',"$src/AndroidManifest.xml",'-I',$AndroidJar,'-o','resources.apk','resources.zip')
    Invoke-Checked "$env:JAVA_HOME/bin/javac.exe" @('-source','8','-target','8','-encoding','UTF-8','-bootclasspath',"$AndroidJar;$BuildTools/core-lambda-stubs.jar",'-d',$classes,"$src/IslandActivity.java","$src/LevelFile.java","$src/UpdateFile.java","$src/AppUpdate.java")
    Invoke-Checked "$env:JAVA_HOME/bin/jar.exe" @('cf','code.jar','-C',$classes,'.')
    Invoke-Checked "$BuildTools/d8.bat" @('--min-api','26','--lib',$AndroidJar,'--output',$stage,'code.jar')
    Invoke-Checked "$BuildTools/aapt.exe" @('add','resources.apk','classes.dex')
    Invoke-Checked "$BuildTools/zipalign.exe" @('-f','4','resources.apk','aligned.apk')
    Invoke-Checked "$BuildTools/apksigner.bat" @('sign','--ks',$KeyStore,'--ks-pass','env:ISLAND_KEY_PASS','--ks-key-alias','island','--v4-signing-enabled','false','--out','tablet.apk','aligned.apk')
    Invoke-Checked "$BuildTools/apksigner.bat" @('verify','--verbose','tablet.apk')
    Copy-Item -LiteralPath 'tablet.apk' -Destination "$root/grade6-tablet.apk" -Force
    $manifest = [xml](Get-Content -Raw "$src/AndroidManifest.xml")
    $code = $manifest.manifest.GetAttribute('versionCode','http://schemas.android.com/apk/res/android')
    @{versionCode=[int]$code;sha256=(Get-FileHash "$root/grade6-tablet.apk").Hash.ToLowerInvariant()} | ConvertTo-Json | Set-Content "$root/tablet-release.json" -Encoding ascii
} finally { Pop-Location }
