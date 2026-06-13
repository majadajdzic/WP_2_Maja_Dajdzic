$root = Split-Path -Parent $PSScriptRoot
$extensions = '*.ts','*.js','*.css','*.html','*.scss','*.md','*.json','*.svg','*.tsx','*.jsx'
$ignore = @('node_modules','dist','.git','out','build')

Write-Host "Root: $root"

function ShouldIgnore($path) {
    foreach ($i in $ignore) {
        if ($path -like "*\$i\*" -or $path -like "*\$i") { return $true }
    }
    return $false
}

Get-ChildItem -Path $root -Recurse -File | Where-Object {
    $ext = $_.Extension
    $extensions -contains ("*" + $ext) -and -not (ShouldIgnore $_.FullName)
} | ForEach-Object {
    $file = $_.FullName
    $text = Get-Content -Raw -LiteralPath $file -ErrorAction SilentlyContinue
    if (-not $text) { return }
    $orig = $text
    # Remove HTML comments
    $text = [regex]::Replace($text, '<!--([\s\S]*?)-->', '', 'Singleline')
    # Remove block comments /* ... */
    $text = [regex]::Replace($text, '/\*([\s\S]*?)\*/', '', 'Singleline')
    # Remove // comments not preceded by : (to avoid http://)
    $text = [regex]::Replace($text, '(?m)(?<!:)//.*$', '')

    if ($text -ne $orig) {
        try {
            Set-Content -LiteralPath $file -Value $text -Encoding UTF8
            Write-Host "Stripped comments: $file"
        } catch {
            Write-Host "Failed to write: $file -> $_"
        }
    }
}

Write-Host 'Done stripping comments.'
