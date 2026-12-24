Add-Type -AssemblyName System.Drawing
$assets = "D:\Qomar\sailacademypare\src\assets"
New-Item -ItemType Directory -Force -Path $assets | Out-Null

function New-RoundedRect([float]$x, [float]$y, [float]$w, [float]$h, [float]$r) {
  $path = New-Object System.Drawing.Drawing2D.GraphicsPath
  $d = $r * 2
  $path.AddArc($x, $y, $d, $d, 180, 90)
  $path.AddArc($x + $w - $d, $y, $d, $d, 270, 90)
  $path.AddArc($x + $w - $d, $y + $h - $d, $d, $d, 0, 90)
  $path.AddArc($x, $y + $h - $d, $d, $d, 90, 90)
  $path.CloseFigure()
  return $path
}

function New-Color([string]$hex, [int]$alpha = 255) {
  $c = [System.Drawing.ColorTranslator]::FromHtml($hex)
  return [System.Drawing.Color]::FromArgb($alpha, $c.R, $c.G, $c.B)
}

# ---------------- Apple touch icon 180x180 ----------------
$bmp = New-Object System.Drawing.Bitmap 180, 180
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear((New-Color "#0E2A44"))

$sunBrush = New-Object System.Drawing.SolidBrush (New-Color "#E8B04B")
$g.FillEllipse($sunBrush, 108, 36, 36, 36)

$whiteBrush = New-Object System.Drawing.SolidBrush (New-Color "#F7F4EE")
$mastPen = New-Object System.Drawing.Pen (New-Color "#F7F4EE"), 7
$mastPen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$mastPen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$g.DrawLine($mastPen, 84, 30, 84, 132)

$mainSail = @(
  (New-Object System.Drawing.PointF 92, 40),
  (New-Object System.Drawing.PointF 132, 104),
  (New-Object System.Drawing.PointF 92, 104)
)
$g.FillPolygon($whiteBrush, $mainSail)

$jib = @(
  (New-Object System.Drawing.PointF 78, 54),
  (New-Object System.Drawing.PointF 78, 104),
  (New-Object System.Drawing.PointF 50, 104)
)
$g.FillPolygon($sunBrush, $jib)

$wavePen = New-Object System.Drawing.Pen (New-Color "#7FD1D6"), 8
$wavePen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$wavePen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$g.DrawBezier($wavePen, 22, 146, 44, 132, 58, 160, 82, 146)
$g.DrawBezier($wavePen, 82, 146, 104, 132, 118, 160, 142, 146)
$g.DrawBezier($wavePen, 142, 146, 150, 140, 154, 138, 160, 142)
$g.Dispose()
$bmp.Save((Join-Path $assets "apple-touch-icon.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

# ---------------- OG image 1200x630 ----------------
$W = 1200; $H = 630
$bmp = New-Object System.Drawing.Bitmap $W, $H
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit

$rect = New-Object System.Drawing.Rectangle 0, 0, $W, $H
$grad = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, (New-Color "#0E2A44"), (New-Color "#061726"), 35
$g.FillRectangle($grad, $rect)

# glow blobs
$tealGlow = New-Object System.Drawing.SolidBrush (New-Color "#1494A0" 60)
$g.FillEllipse($tealGlow, 820, -180, 620, 620)
$goldGlow = New-Object System.Drawing.SolidBrush (New-Color "#E8B04B" 28)
$g.FillEllipse($goldGlow, -160, 420, 520, 420)

# waves bottom
$w1 = New-Object System.Drawing.Pen (New-Color "#7FD1D6" 46), 3
$w1.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$w1.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
for ($k = 0; $k -lt 3; $k++) {
  $yy = 560 + $k * 22
  $g.DrawBezier($w1, -20, $yy, 160, $yy - 34, 320, $yy + 34, 500, $yy)
  $g.DrawBezier($w1, 500, $yy, 680, $yy - 34, 840, $yy + 34, 1020, $yy)
  $g.DrawBezier($w1, 1020, $yy, 1120, $yy - 18, 1180, $yy + 14, 1240, $yy)
}

# right illustration: sun + stylised sail + ring
$ringPen = New-Object System.Drawing.Pen (New-Color "#FFFFFF" 26), 2
$g.DrawEllipse($ringPen, 760, 60, 420, 420)
$sun = New-Object System.Drawing.SolidBrush (New-Color "#E8B04B")
$g.FillEllipse($sun, 900, 150, 150, 150)

$mast = New-Object System.Drawing.Pen (New-Color "#F7F4EE"), 8
$mast.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$mast.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$g.DrawLine($mast, 892, 118, 892, 430)

$bigWhite = New-Object System.Drawing.SolidBrush (New-Color "#F7F4EE")
$sail1 = @(
  (New-Object System.Drawing.PointF 906, 132),
  (New-Object System.Drawing.PointF 1084, 388),
  (New-Object System.Drawing.PointF 906, 388)
)
$g.FillPolygon($bigWhite, $sail1)
$sail2 = @(
  (New-Object System.Drawing.PointF 878, 176),
  (New-Object System.Drawing.PointF 878, 388),
  (New-Object System.Drawing.PointF 754, 388)
)
$g.FillPolygon($sun, $sail2)

# logo badge
$badge = New-RoundedRect 80 74 86 86 22
$badgeBrush = New-Object System.Drawing.SolidBrush (New-Color "#16456B")
$g.FillPath($badgeBrush, $badge)
$badgePen = New-Object System.Drawing.Pen (New-Color "#FFFFFF" 46), 2
$g.DrawPath($badgePen, $badge)

$bs = New-Object System.Drawing.SolidBrush (New-Color "#E8B04B")
$g.FillEllipse($bs, 136, 92, 18, 18)
$bw = New-Object System.Drawing.SolidBrush (New-Color "#F7F4EE")
$bm = New-Object System.Drawing.Pen (New-Color "#F7F4EE"), 4
$bm.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$bm.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$g.DrawLine($bm, 122, 94, 122, 138)
$p1 = @((New-Object System.Drawing.PointF 127, 100), (New-Object System.Drawing.PointF 144, 134), (New-Object System.Drawing.PointF 127, 134))
$g.FillPolygon($bw, $p1)
$p2 = @((New-Object System.Drawing.PointF 117, 108), (New-Object System.Drawing.PointF 117, 134), (New-Object System.Drawing.PointF 100, 134))
$g.FillPolygon($bs, $p2)

# text
$fontTitle = New-Object System.Drawing.Font "Georgia", 62, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
$fontSub = New-Object System.Drawing.Font "Segoe UI", 34, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)
$fontBody = New-Object System.Drawing.Font "Segoe UI", 25, ([System.Drawing.FontStyle]::Regular), ([System.Drawing.GraphicsUnit]::Pixel)
$fontSmall = New-Object System.Drawing.Font "Segoe UI", 21, ([System.Drawing.FontStyle]::Bold), ([System.Drawing.GraphicsUnit]::Pixel)

$tWhite = New-Object System.Drawing.SolidBrush (New-Color "#FFFFFF")
$tGold = New-Object System.Drawing.SolidBrush (New-Color "#F1C36C")
$tSoft = New-Object System.Drawing.SolidBrush (New-Color "#D7E3EC")
$tMuted = New-Object System.Drawing.SolidBrush (New-Color "#9DB4C6")

$g.DrawString("Sail Academy Pare", $fontTitle, $tWhite, 78, 200)
$goldBar = New-Object System.Drawing.SolidBrush (New-Color "#E8B04B")
$g.FillRectangle($goldBar, 82, 292, 96, 6)
$g.DrawString("Kursus Kapal Pesiar & Perhotelan", $fontSub, $tGold, 80, 322)
$g.DrawString("Kampung Inggris, Pare, Kediri - Jawa Timur", $fontBody, $tSoft, 80, 382)
$g.DrawString("Pelatihan praktis  |  Latihan interview  |  English for hospitality", $fontSmall, $tMuted, 80, 470)

$g.Dispose()
$bmp.Save((Join-Path $assets "og.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

# logo.png (512) for schema/other use - reuse OG? create square logo
$bmp = New-Object System.Drawing.Bitmap 512, 512
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.Clear((New-Color "#0E2A44"))
$s = New-Object System.Drawing.SolidBrush (New-Color "#E8B04B")
$g.FillEllipse($s, 300, 100, 104, 104)
$w = New-Object System.Drawing.SolidBrush (New-Color "#F7F4EE")
$mp = New-Object System.Drawing.Pen (New-Color "#F7F4EE"), 20
$mp.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$mp.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$g.DrawLine($mp, 236, 84, 236, 376)
$q1 = @((New-Object System.Drawing.PointF 262, 110), (New-Object System.Drawing.PointF 374, 300), (New-Object System.Drawing.PointF 262, 300))
$g.FillPolygon($w, $q1)
$q2 = @((New-Object System.Drawing.PointF 214, 160), (New-Object System.Drawing.PointF 214, 300), (New-Object System.Drawing.PointF 132, 300))
$g.FillPolygon($s, $q2)
$wp = New-Object System.Drawing.Pen (New-Color "#7FD1D6"), 20
$wp.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
$wp.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
$g.DrawBezier($wp, 64, 418, 128, 384, 160, 448, 224, 418)
$g.DrawBezier($wp, 224, 418, 288, 384, 320, 448, 384, 418)
$g.DrawBezier($wp, 384, 418, 416, 398, 432, 392, 448, 402)
$g.Dispose()
$bmp.Save((Join-Path $assets "logo.png"), [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

Write-Output "Assets generated:"
Get-ChildItem $assets | Select-Object Name, Length | Format-Table -AutoSize
