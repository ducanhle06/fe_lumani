param(
  [int]$Port = 8123
)

$ErrorActionPreference = "Stop"

$repoRoot = Split-Path $PSScriptRoot -Parent
$pages = @(
  "index.html",
  "auth.html",
  "product-detail.html",
  "cart.html",
  "checkout.html",
  "profile.html",
  "admin.html",
  "admin-products.html",
  "admin-promos.html"
)

Push-Location $repoRoot
$server = $null

try {
  $server = Start-Process -FilePath "py" -ArgumentList "-m", "http.server", $Port -PassThru -WindowStyle Hidden
  Start-Sleep -Seconds 2

  foreach ($page in $pages) {
    $response = Invoke-WebRequest -Uri ("http://127.0.0.1:{0}/{1}" -f $Port, $page) -UseBasicParsing
    if ($response.StatusCode -ne 200) {
      throw "Smoke test failed for $page with status $($response.StatusCode)"
    }
    if ($response.Content -notmatch "logo-lumina\.png") {
      throw "Logo reference missing in $page"
    }
    Write-Host ("OK`t{0}`t{1}" -f $page, $response.StatusCode)
  }

  $logo = Invoke-WebRequest -Uri ("http://127.0.0.1:{0}/assets/images/logo-lumina.png" -f $Port) -UseBasicParsing
  if ($logo.StatusCode -ne 200) {
    throw "Logo asset failed with status $($logo.StatusCode)"
  }

  Write-Host "SMOKE_TEST_OK"
}
finally {
  if ($server -and !$server.HasExited) {
    Stop-Process -Id $server.Id -Force
  }
  Pop-Location
}