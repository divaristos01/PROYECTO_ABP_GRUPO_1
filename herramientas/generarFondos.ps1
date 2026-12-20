# Crea las versiones de mañana, tarde y noche de las imágenes de los lugares.
# Uso (desde esta carpeta):
#   .\generarFondos.ps1                  -> las 6 de siempre
#   .\generarFondos.ps1 playa2 cueva2    -> solo esas (img/playa2.png, img/cueva2.png)
# Si Windows no deja ejecutarlo:
#   powershell -ExecutionPolicy Bypass -File .\generarFondos.ps1 playa2

param([string[]]$Imagenes = @("playa", "restos_avion", "selva", "manantial", "cueva", "acantilado"))
Add-Type -AssemblyName System.Drawing

$img = Join-Path $PSScriptRoot "..\img"
$destino = Join-Path $img "fondos"
New-Item -ItemType Directory -Force $destino | Out-Null

# Filtro de color de cada momento: filas R, G, B, A, desplazamiento
$filtros = @{
    "manana" = @(@(1.05, 0, 0, 0, 0), @(0, 1.05, 0, 0, 0), @(0, 0, 1.05, 0, 0), @(0, 0, 0, 1, 0), @(0.02, 0.02, 0.02, 0, 1))
    "tarde"  = @(@(1.0, 0, 0, 0, 0), @(0.10, 0.85, 0, 0, 0), @(0.14, 0.05, 0.70, 0, 0), @(0, 0, 0, 1, 0), @(0.06, 0.02, 0.0, 0, 1))
    "noche"  = @(@(0.22, 0.03, 0.03, 0, 0), @(0.03, 0.28, 0.05, 0, 0), @(0.05, 0.08, 0.50, 0, 0), @(0, 0, 0, 1, 0), @(0.0, 0.01, 0.06, 0, 1))
}

foreach ($nombre in $Imagenes) {
    $nombre = $nombre -replace "\.png$", ""
    $ruta = Join-Path $img "$nombre.png"
    if (-not (Test-Path $ruta)) { Write-Host "No existe $ruta"; continue }

    $origen = [System.Drawing.Image]::FromFile((Resolve-Path $ruta))
    # A 1600 de ancho para que no pesen tanto
    $ancho = 1600
    $alto = [int]($origen.Height * $ancho / $origen.Width)

    foreach ($momento in "manana", "tarde", "noche") {
        $m = New-Object System.Drawing.Imaging.ColorMatrix
        $f = $filtros[$momento]
        for ($i = 0; $i -lt 5; $i++) { for ($j = 0; $j -lt 5; $j++) { $m.Item($i, $j) = [single]$f[$i][$j] } }
        $attr = New-Object System.Drawing.Imaging.ImageAttributes
        $attr.SetColorMatrix($m)

        $bmp = New-Object System.Drawing.Bitmap $ancho, $alto
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $g.DrawImage($origen, (New-Object System.Drawing.Rectangle 0, 0, $ancho, $alto), 0, 0, $origen.Width, $origen.Height, [System.Drawing.GraphicsUnit]::Pixel, $attr)

        # Tarde: brillo naranja abajo. Noche: cielo más oscuro arriba
        if ($momento -eq "tarde") {
            $b = New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Object System.Drawing.Point 0, 0), (New-Object System.Drawing.Point 0, $alto), [System.Drawing.Color]::FromArgb(70, 120, 60, 140), [System.Drawing.Color]::FromArgb(60, 255, 150, 60))
            $g.FillRectangle($b, 0, 0, $ancho, $alto); $b.Dispose()
        }
        if ($momento -eq "noche") {
            $b = New-Object System.Drawing.Drawing2D.LinearGradientBrush((New-Object System.Drawing.Point 0, 0), (New-Object System.Drawing.Point 0, $alto), [System.Drawing.Color]::FromArgb(110, 5, 10, 35), [System.Drawing.Color]::FromArgb(20, 20, 40, 90))
            $g.FillRectangle($b, 0, 0, $ancho, $alto); $b.Dispose()
        }

        $g.Dispose()
        $bmp.Save((Join-Path $destino "${nombre}_$momento.png"), [System.Drawing.Imaging.ImageFormat]::Png)
        $bmp.Dispose()
    }
    $origen.Dispose()
    Write-Host "Hecho: $nombre"
}
