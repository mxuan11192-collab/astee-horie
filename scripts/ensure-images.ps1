# Tu dong copy hinh anh tu PowerPoint neu thieu
$ppt = "C:\Users\AHVN\Downloads\THE GOLD OF TOILET.pptx"
$dest = Join-Path $PSScriptRoot "..\public\images\ppt"
$marker = Join-Path $dest "image1.png"

if (-not (Test-Path $marker)) {
    Write-Host "Dang copy hinh anh tu PowerPoint..."
    if (-not (Test-Path $ppt)) {
        Write-Host "CANH BAO: Khong tim thay file PPT tai: $ppt"
        exit 0
    }
    $zip = Join-Path $env:TEMP "gold-toilet.zip"
    $extract = Join-Path $env:TEMP "gold-toilet-extract"
    Copy-Item $ppt $zip -Force
    if (Test-Path $extract) { Remove-Item $extract -Recurse -Force }
    Expand-Archive -Path $zip -DestinationPath $extract -Force
    New-Item -ItemType Directory -Force -Path $dest | Out-Null
    Copy-Item "$extract\ppt\media\*.png" $dest -Force
    Write-Host "Da copy 10 hinh anh vao public/images/ppt/"
}
