# powershell -File gpu_guard.ps1 seq            full GPU render, falls back to CPU at the first problem
# powershell -File gpu_guard.ps1 test b74 b27   one frame per shot into $env:TESTDIR, no fallback
$ErrorActionPreference = "Continue"
Set-Location $PSScriptRoot
$blender = "C:\Program Files\Blender Foundation\Blender 5.2\blender.exe"
$log = Join-Path $env:TEMP "titanic_blender"
$start = Get-Date
$maxTemp = 0
$why = $null
$env:GPU = "1"; $env:SAMPLES = "12"; $env:LOOP = "10"; $env:FPS = "8"
$argl = @("-b", "--factory-startup", "-P", "ti_models.py", "--") + $args
$p = Start-Process $blender -ArgumentList $argl -PassThru -NoNewWindow -RedirectStandardOutput "$log.out" -RedirectStandardError "$log.err"
$null = $p.Handle
while (-not $p.HasExited) {
    Start-Sleep -Seconds 3
    $temp = [int](nvidia-smi --query-gpu=temperature.gpu --format=csv,noheader,nounits)
    if ($temp -gt $maxTemp) { $maxTemp = $temp }
    if ($temp -ge 82) { $why = "GPU temperature $temp C" }
    if (Get-WinEvent -FilterHashtable @{LogName = 'System'; ProviderName = 'nvlddmkm'; StartTime = $start } -ErrorAction SilentlyContinue) { $why = "nvlddmkm driver event" }
    if ($why) { Stop-Process -Id $p.Id -Force; $p.WaitForExit(); break }
}
if (-not $why -and $p.ExitCode -ne 0) { $why = "blender exit code $($p.ExitCode)" }
if (-not $why -and (Select-String -Path "$log.out", "$log.err" -Pattern "Traceback" -Quiet)) { $why = "python error" }
Select-String -Path "$log.out" -Pattern "^TIME" | ForEach-Object { $_.Line }
"max GPU temperature: $maxTemp C; seconds: $([int]((Get-Date) - $start).TotalSeconds)"
if (-not $why) { "GPU run OK"; exit 0 }
"GPU run stopped: $why"
Get-Content "$log.err" -Tail 15
if ($args[0] -ne "seq") { exit 1 }
$env:SAMPLES = "12"
"falling back to CPU (finished frames are kept; the last one is checked first)"
python -c "from PIL import Image; import glob, os; [os.remove(f) for f in glob.glob('render/seq/*/*.jpg') if os.path.getmtime(f) > $([DateTimeOffset]::new($start).ToUnixTimeSeconds()) and not (lambda f: (lambda i: (i.load(), True))(Image.open(f)) if open(f,'rb').read()[-2:] == b'\xff\xd9' else False)(f)]"
$env:GPU = $null
& $blender -b --factory-startup -P ti_models.py -- @args > "$log.cpu.out"
Select-String -Path "$log.cpu.out" -Pattern "^TIME|Traceback" | ForEach-Object { $_.Line }
