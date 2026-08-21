@echo off
title Overlay Coffee Melbourne - Local Server
echo ===================================================
echo   Starting Overlay Coffee Melbourne 3D Website
echo ===================================================
echo.
echo Running local web server at http://localhost:8080...
echo.

powershell -ExecutionPolicy Bypass -NoProfile -Command "$p=8080; $listener = New-Object System.Net.HttpListener; $listener.Prefixes.Add('http://localhost:' + $p + '/'); try { $listener.Start() } catch { Write-Host 'Port in use, opening browser...'; Start-Process 'http://localhost:8080'; exit }; Write-Host 'Server active at http://localhost:8080/'; Start-Process 'http://localhost:8080'; while($listener.IsListening){ $c = $listener.GetContext(); $req = $c.Request; $res = $c.Response; $res.AddHeader('Access-Control-Allow-Origin', '*'); $url = $req.Url.LocalPath; if($url -eq '/' -or $url -eq ''){$url='/index.html'}; $rel = $url.TrimStart('/').Replace('/', '\'); $f = Join-Path (Get-Location) $rel; if(Test-Path $f -PathType Leaf){ $b = [System.IO.File]::ReadAllBytes($f); $ext = [System.IO.Path]::GetExtension($f).ToLower(); switch($ext){ '.html'{$res.ContentType='text/html; charset=utf-8'} '.css'{$res.ContentType='text/css; charset=utf-8'} '.js'{$res.ContentType='application/javascript; charset=utf-8'} '.jsx'{$res.ContentType='application/javascript; charset=utf-8'} '.png'{$res.ContentType='image/png'} '.jpg'{$res.ContentType='image/jpeg'} '.jpeg'{$res.ContentType='image/jpeg'} '.svg'{$res.ContentType='image/svg+xml'} '.json'{$res.ContentType='application/json; charset=utf-8'} default{$res.ContentType='application/octet-stream'} }; $res.ContentLength64 = $b.Length; $res.OutputStream.Write($b, 0, $b.Length); } else { $res.StatusCode = 404; }; $res.Close(); }"
pause
