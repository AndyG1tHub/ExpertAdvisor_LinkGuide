# 从原素材目录同步编号图片；不会删除任何现有图片，也不会修改原始素材。
param([string]$SourceDirectory)
$ErrorActionPreference = 'Stop'
$projectPath = Split-Path -Parent $PSScriptRoot
if (-not $SourceDirectory) { $SourceDirectory = Split-Path -Parent $projectPath }
$sourcePath = (Resolve-Path -LiteralPath $SourceDirectory).Path
$imagePath = Join-Path $projectPath 'assets\screenshots'
New-Item -ItemType Directory -Force -Path $imagePath | Out-Null
$images = Get-ChildItem -LiteralPath $sourcePath -File | Where-Object { $_.Name -match '^\d+(?:\.\d+)+\.(png|jpg|jpeg|webp)$' }
foreach ($image in $images) { Copy-Item -LiteralPath $image.FullName -Destination (Join-Path $imagePath $image.Name) -Force }
$imageMap = [ordered]@{}
Get-ChildItem -LiteralPath $imagePath -File | Where-Object { $_.Name -match '^\d+(?:\.\d+)+\.(png|jpg|jpeg|webp)$' } | Sort-Object Name | ForEach-Object { $imageMap[$_.BaseName] = $_.Name }
$json = ConvertTo-Json -InputObject $imageMap -Depth 4
$utf8 = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText((Join-Path $projectPath 'data\images.js'), "// Generated image index. Original numbered filenames are preserved.`r`nwindow.MT_IMAGES = $json;`r`n", $utf8)
$textPath = Join-Path $sourcePath '000init.txt'
if (Test-Path -LiteralPath $textPath) { Copy-Item -LiteralPath $textPath -Destination (Join-Path $projectPath 'source\000init.txt') -Force }
Write-Host ("Synced {0} numbered images. Refresh the browser to see updates." -f $images.Count)
Write-Host 'Tutorial wording and branches are edited separately in data/guide.js.'
