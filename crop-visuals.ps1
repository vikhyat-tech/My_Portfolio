$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Drawing
$bounds=@{
 sales=@('sales-dashboard.png',@(19,25,23,35),@(43,25,26,35),@(69,9,31,51),@(19,62,37,38),@(57,62,43,38))
 dmart=@('dmart-sales-dashboard.png',@(13,20,33,41),@(47,17,31,44),@(13,63,17,37),@(30,63,24,37),@(54,63,24,37))
 covid=@('covid-dashboard.png',@(15,26,29,36),@(44,26,25,36),@(70,26,30,36),@(15,64,34,36),@(50,64,50,36))
 ipl=@('ipl-dashboard.png',@(17,53,29,46),@(63,15,36,36),@(48,53,51,46))
 netflix=@('netflix-dashboard.png',@(1,32,40,33),@(43,32,26,33),@(71,32,28,33),@(1,66,26,34),@(28,66,27,34),@(56,66,43,34))
 credit=@('credit-card-dashboard.png',@(33,46,21,21),@(1,46,32,21),@(55,46,44,21),@(1,68,32,32),@(33,68,21,32),@(55,68,21,32),@(77,68,23,32))
}
$out='outputs'
New-Item -ItemType Directory -Path $out -Force | Out-Null
foreach($key in $bounds.Keys){
 $items=$bounds[$key]
 $source=[System.Drawing.Image]::FromFile((Resolve-Path ("outputs/"+$items[0])).Path)
 try{
  for($i=1;$i -lt $items.Count;$i++){
   $r=$items[$i]
   $x=[int][Math]::Floor($source.Width*$r[0]/100)
   $y=[int][Math]::Floor($source.Height*$r[1]/100)
   $w=[int][Math]::Min($source.Width-$x,[Math]::Ceiling($source.Width*$r[2]/100))
   $h=[int][Math]::Min($source.Height-$y,[Math]::Ceiling($source.Height*$r[3]/100))
   $bitmap=New-Object System.Drawing.Bitmap $w,$h
   $graphics=[System.Drawing.Graphics]::FromImage($bitmap)
   try{
    $dest=New-Object System.Drawing.Rectangle 0,0,$w,$h
    $src=New-Object System.Drawing.Rectangle $x,$y,$w,$h
    $graphics.DrawImage($source,$dest,$src,[System.Drawing.GraphicsUnit]::Pixel)
    $bitmap.Save((Join-Path (Resolve-Path $out).Path ("$key-"+($i-1)+".png")),[System.Drawing.Imaging.ImageFormat]::Png)
   }finally{$graphics.Dispose();$bitmap.Dispose()}
  }
 }finally{$source.Dispose()}
}
