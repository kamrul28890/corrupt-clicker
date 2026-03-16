Add-Type -AssemblyName System.Drawing

$ErrorActionPreference = 'Stop'

function Resize-Image {
    param(
        [string]$Source,
        [string]$Target,
        [int]$MaxWidth,
        [int]$MaxHeight
    )

    $image = [System.Drawing.Image]::FromFile($Source)
    try {
        $scale = [Math]::Min($MaxWidth / $image.Width, $MaxHeight / $image.Height)
        if ($scale -gt 1) {
            $scale = 1
        }

        $newWidth = [Math]::Max(1, [int][Math]::Round($image.Width * $scale))
        $newHeight = [Math]::Max(1, [int][Math]::Round($image.Height * $scale))

        $bitmap = New-Object System.Drawing.Bitmap($newWidth, $newHeight)
        try {
            $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
            try {
                $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
                $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
                $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
                $graphics.Clear([System.Drawing.Color]::Transparent)
                $graphics.DrawImage($image, 0, 0, $newWidth, $newHeight)
            }
            finally {
                $graphics.Dispose()
            }

            $targetDir = Split-Path -Parent $Target
            if (-not (Test-Path $targetDir)) {
                New-Item -ItemType Directory -Force -Path $targetDir | Out-Null
            }
            $bitmap.Save($Target, [System.Drawing.Imaging.ImageFormat]::Png)
        }
        finally {
            $bitmap.Dispose()
        }
    }
    finally {
        $image.Dispose()
    }
}

$jobs = @(
    @{ Source = 'assets/portraits/rahim_t1.png'; Target = 'assets/web/portraits/rahim_t1.png'; MaxWidth = 512; MaxHeight = 768 },
    @{ Source = 'assets/portraits/rahim_t2.png'; Target = 'assets/web/portraits/rahim_t2.png'; MaxWidth = 512; MaxHeight = 768 },
    @{ Source = 'assets/portraits/rahim_t3.png'; Target = 'assets/web/portraits/rahim_t3.png'; MaxWidth = 512; MaxHeight = 768 },
    @{ Source = 'assets/portraits/local_mastaan.png'; Target = 'assets/web/events/local_mastaan.png'; MaxWidth = 480; MaxHeight = 480 },
    @{ Source = 'assets/portraits/vat_inspector.png'; Target = 'assets/web/events/vat_inspector.png'; MaxWidth = 480; MaxHeight = 480 },
    @{ Source = 'assets/portraits/competitor_rival.png'; Target = 'assets/web/events/competitor_rival.png'; MaxWidth = 480; MaxHeight = 480 },
    @{ Source = 'assets/portraits/sympathetic_auntie.png'; Target = 'assets/web/icons/sympathetic_auntie.png'; MaxWidth = 256; MaxHeight = 256 },
    @{ Source = 'assets/portraits/rickshaw_parking.png'; Target = 'assets/web/icons/rickshaw_parking.png'; MaxWidth = 256; MaxHeight = 256 },
    @{ Source = 'assets/portraits/beggar_network.png'; Target = 'assets/web/icons/beggar_network.png'; MaxWidth = 256; MaxHeight = 256 },
    @{ Source = 'assets/portraits/pirated_dvds.png'; Target = 'assets/web/icons/pirated_dvds.png'; MaxWidth = 256; MaxHeight = 256 },
    @{ Source = 'assets/portraits/fake_sunglasses.png'; Target = 'assets/web/icons/fake_sunglasses.png'; MaxWidth = 256; MaxHeight = 256 },
    @{ Source = 'assets/portraits/herbal_chaa.png'; Target = 'assets/web/icons/herbal_chaa.png'; MaxWidth = 256; MaxHeight = 256 }
)

foreach ($job in $jobs) {
    if (Test-Path $job.Source) {
        Resize-Image -Source $job.Source -Target $job.Target -MaxWidth $job.MaxWidth -MaxHeight $job.MaxHeight
    }
}
