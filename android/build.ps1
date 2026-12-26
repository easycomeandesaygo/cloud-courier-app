# Run from project root: pwsh -File work/android/build.ps1
[CmdletBinding()]
param([switch]$TestShell,[switch]$Stage)
$ErrorActionPreference='Stop'
Set-StrictMode -Version Latest
Add-Type -AssemblyName System.Security
$base=$PSScriptRoot
$root=(Get-Item $base).Parent.Parent.FullName
$source=if ($TestShell) { "$base/test" } else { "$root/work/game" }
if (!(Test-Path "$source/index.html")) { throw "Missing $source/index.html" }
$sdk=$env:ANDROID_HOME
if (!$sdk) { $sdk="$env:LOCALAPPDATA/Android/Sdk" }
$tools="$sdk/build-tools/36.0.0"
$api="$sdk/platforms/android-36/android.jar"
if (!(Test-Path -LiteralPath $api)) {throw "Missing $api"}
$keystore="$base/keys/courier.p12"
$passwordFile="$base/keys/pass.dpapi"
$out=if($TestShell) {"$base/test-shell.apk"} elseif ($Stage) {"$base/stage.apk"} else {"$root/outputs/云海信使.apk"}
function Invoke-Checked([string]$file,[string[]]$argv) {
    & $file @argv
    if ($LASTEXITCODE -ne 0) {throw "$file failed with exit code $LASTEXITCODE"}
}
Push-Location $base
try {
    $null=New-Item -Force -ItemType Directory keys,bin -ErrorAction Stop
    if (!(Test-Path -LiteralPath $passwordFile)) {
        if (Test-Path -LiteralPath $keystore) {throw 'Missing signing password'}
        $random=[System.Security.Cryptography.RandomNumberGenerator]::GetBytes(40)
        [IO.File]::WriteAllBytes($passwordFile,[System.Security.Cryptography.ProtectedData]::Protect($random,$null,'CurrentUser'))
    }
    $plainBytes=[System.Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($passwordFile),$null,'CurrentUser')
    $env:COURIER_PASS=([BitConverter]::ToString($plainBytes) -replace '-','')
    if (!(Test-Path -LiteralPath $keystore)) {
        Invoke-Checked keytool @('-genkeypair','-keystore',$keystore,'-storetype','PKCS12','-alias','cloudcourier','-keyalg','RSA','-keysize','3072','-validity','12000','-dname','CN=Cloud Courier, O=Cloud Courier','-storepass:env','COURIER_PASS','-keypass:env','COURIER_PASS')
    }
    $stageDir=if ($TestShell) {'bin/shell'} elseif ($Stage) {'bin/stage'} else {'bin/release'}
    $null=New-Item -Force -ItemType Directory "$stageDir/res/drawable-xxxhdpi","$stageDir/classes","$stageDir/dex"
    $compiled="$stageDir/resources.zip"
    $resource="$stageDir/resources.apk"
    $aligned="$stageDir/aligned.apk"
    $signed="$stageDir/signed.apk"
    $icon="$stageDir/res/drawable-xxxhdpi/launcher.png"
    Copy-Item -Path res/values,res/drawable-anydpi-v26,res/xml -Destination "$stageDir/res" -Force -Recurse
    if (Test-Path "$base/icon.png") {
        Invoke-Checked ffmpeg @('-v','error','-y','-i',"$base/icon.png",'-vf','scale=320:320:flags=lanczos','-frames:v','1',$icon)
    } elseif ($TestShell -or $Stage) {
        Invoke-Checked ffmpeg @('-v','error','-y','-f','lavfi','-i','color=c=0x2d89bd:s=192x192','-frames:v','1',$icon)
    } else {throw 'Missing work/game/icon.png'}
    Invoke-Checked "$tools/aapt2.exe" @('compile','--dir',"$stageDir/res",'-o',$compiled)
    $assets=if ($TestShell) {'test'} else {'../game'}
    Invoke-Checked "$tools/aapt2.exe" @('link','--manifest','AndroidManifest.xml','-I',$api,'-A',$assets,'-0','.mp3','-0','.m4a','-0','.ogg','-0','.wav','-0','.webm','-0','.mp4','-0','.webp','-0','.png','-0','.jpg','-o',$resource,$compiled)
    $javaFiles=Get-ChildItem src/*.java -Name | ForEach-Object {"src/$_"}
    Invoke-Checked javac (@('-encoding','UTF-8','-source','8','-target','8','-Xlint:-options','-bootclasspath',"$api;$tools/core-lambda-stubs.jar",'-d',"$stageDir/classes") + $javaFiles)
    Invoke-Checked jar @('cf',"$stageDir/bytecode.jar",'-C',"$stageDir/classes",'.')
    Invoke-Checked java @('-cp',"$tools/lib/d8.jar",'com.android.tools.r8.D8','--release','--min-api','26','--lib',$api,'--output',"$stageDir/dex","$stageDir/bytecode.jar")
    Invoke-Checked jar @('uf',$resource,'-C',"$stageDir/dex",'classes.dex')
    Invoke-Checked "$tools/zipalign.exe" @('-f','4',$resource,$aligned)
    Invoke-Checked java @('-jar',"$tools/lib/apksigner.jar",'sign','--ks',$keystore,'--ks-key-alias','cloudcourier','--ks-pass','env:COURIER_PASS','--v4-signing-enabled','false','--out',$signed,$aligned)
    Invoke-Checked java @('-jar',"$tools/lib/apksigner.jar",'verify','--verbose',$signed)
    Invoke-Checked "$tools/zipalign.exe" @('-c','4',$signed)
    Copy-Item -LiteralPath $signed -Destination $out -Force
    Get-Item -LiteralPath $out | Select-Object FullName,Length,LastWriteTime
} finally {
    Remove-Item -LiteralPath Env:\COURIER_PASS -ErrorAction SilentlyContinue
    Pop-Location
}
