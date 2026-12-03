param(
  [int]$Port = 8765,
  [switch]$OpenBrowser
)

$root = [System.IO.Path]::GetFullPath($PSScriptRoot)

$mimeTypes = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.png'  = 'image/png'
  '.ico'  = 'image/x-icon'
  '.json' = 'application/json; charset=utf-8'
}

$listener = $null
$boundPort = $null

foreach ($candidate in @($Port) + (($Port + 1)..($Port + 10))) {
  try {
    $l = New-Object System.Net.HttpListener
    $l.Prefixes.Add("http://localhost:$candidate/")
    $l.Start()
    $listener = $l
    $boundPort = $candidate
    break
  } catch {
    try { $l.Close() } catch {}
  }
}

if (-not $listener) {
  Write-Error "Could not bind to any port from $Port to $($Port + 10)."
  if ($OpenBrowser) { Read-Host "Press Enter to exit" }
  exit 1
}

$url = "http://localhost:$boundPort/index.html"
Write-Output "Serving $root at $url"

if ($OpenBrowser) {
  Start-Process $url
}

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    try {
      $reqPath = $ctx.Request.Url.AbsolutePath.TrimStart('/')
      if ([string]::IsNullOrWhiteSpace($reqPath)) { $reqPath = 'index.html' }
      $relPath = $reqPath -replace '/', '\'
      $fullPath = [System.IO.Path]::GetFullPath((Join-Path $root $relPath))

      if (-not $fullPath.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path $fullPath -PathType Leaf)) {
        $ctx.Response.StatusCode = 404
        $bytes = [System.Text.Encoding]::UTF8.GetBytes('404 Not Found')
        $ctx.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        $ctx.Response.Close()
        continue
      }

      $ext = [System.IO.Path]::GetExtension($fullPath).ToLowerInvariant()
      $ctx.Response.ContentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { 'application/octet-stream' }
      $ctx.Response.Headers.Add('Cache-Control', 'no-cache')
      $fileBytes = [System.IO.File]::ReadAllBytes($fullPath)
      $ctx.Response.ContentLength64 = $fileBytes.Length
      $ctx.Response.OutputStream.Write($fileBytes, 0, $fileBytes.Length)
      $ctx.Response.Close()
    } catch {
      try { $ctx.Response.Abort() } catch {}
    }
  }
} finally {
  try { $listener.Stop() } catch {}
}
