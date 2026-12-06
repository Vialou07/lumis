# Encode un WAV en m4a (AAC) et mp3 par le transcodeur Windows (Media Foundation), faute de ffmpeg.
# Usage : powershell -NoProfile -File encoder.ps1 entree.wav sortieSansExtension
param([string]$In, [string]$Out, [string]$Qual = "Medium", [int]$Bitrate = 0)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Media.Transcoding.MediaTranscoder, Windows.Media.Transcoding, ContentType=WindowsRuntime]
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType=WindowsRuntime]
$null = [Windows.Media.MediaProperties.MediaEncodingProfile, Windows.Media.MediaProperties, ContentType=WindowsRuntime]
$ext = [System.WindowsRuntimeSystemExtensions].GetMethods()
$asTaskG = ($ext | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1' })[0]
$asTaskA = ($ext | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncActionWithProgress`1' })[0]
function Wait-Op($op, $type) { $t = $asTaskG.MakeGenericMethod($type).Invoke($null, @($op)); $t.Wait(-1) | Out-Null; $t.Result }
$src = Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync((Resolve-Path $In).Path)) ([Windows.Storage.StorageFile])
foreach ($fmt in 'm4a', 'mp3') {
  $dest = [System.IO.Path]::GetFullPath("$Out.$fmt")
  if (Test-Path $dest) { Remove-Item $dest }
  New-Item -ItemType File $dest | Out-Null
  $o = Wait-Op ([Windows.Storage.StorageFile]::GetFileFromPathAsync($dest)) ([Windows.Storage.StorageFile])
  $q = [Windows.Media.MediaProperties.AudioEncodingQuality]::$Qual
  if ($fmt -eq 'm4a') { $p = [Windows.Media.MediaProperties.MediaEncodingProfile]::CreateM4a($q) } else { $p = [Windows.Media.MediaProperties.MediaEncodingProfile]::CreateMp3($q) }
  if ($Bitrate -gt 0) { $p.Audio.Bitrate = $Bitrate }
  $tc = New-Object Windows.Media.Transcoding.MediaTranscoder
  $prep = Wait-Op ($tc.PrepareFileTranscodeAsync($src, $o, $p)) ([Windows.Media.Transcoding.PrepareTranscodeResult])
  if (-not $prep.CanTranscode) { Write-Error "impossible $fmt : $($prep.FailureReason)"; continue }
  $t = $asTaskA.MakeGenericMethod([double]).Invoke($null, @($prep.TranscodeAsync())); $t.Wait(-1) | Out-Null
}
