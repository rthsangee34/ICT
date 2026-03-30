$directory = "c:/Users/rthsa/OneDrive/Desktop/ICT BASICS LVL3 & LVL 4 PROJECT"
$files = Get-ChildItem -Path $directory -Filter *.html -Recurse

foreach ($file in $files) {
    $content = Get-Content -Path $file.FullName -Raw -Encoding UTF8
    $modified = $false
    
    # 1. Remove the broken <script src= lines (even if followed by the correct one)
    # We look for <script src= alone or followed by another script tag
    $newContent = $content -replace '<script src=\s*<script src="translator.js"></script>', ''
    $newContent = $newContent -replace '<script src=\s*\r?\n\s*<script src="translator.js"></script>', ''
    $newContent = $newContent -replace '<script src=\s*$', ''
    $newContent = $newContent -replace '<script src=\s*\r?\n\s*$', ''
    
    # 2. Remove any existing translator.js script tags to ensure we have only one fresh one at the end
    $newContent = $newContent -replace '<script src=["'']translator.js["'']></script>', ''
    
    # 3. Inject correctly before </body>
    if ($newContent -match '</body>') {
        $newContent = $newContent -replace '</body>', "    <script src=`"translator.js`"></script>`n</body>"
    } else {
        $newContent += "`n<script src=`"translator.js`"></script>"
    }
    
    # 4. Cleanup multiple empty lines
    $newContent = $newContent -replace '\n\s*\n\s*\n', "`n`n"
    
    if ($newContent -ne $content) {
        Set-Content -Path $file.FullName -Value $newContent -Encoding UTF8
        Write-Host "Fixed: $($file.FullName)"
    }
}
