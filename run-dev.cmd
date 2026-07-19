@echo off
setlocal
pushd "%~dp0"

set "PORTABLE_NODE=C:\Users\Fatass\AppData\Local\Temp\codex-netlify\node-v24.18.0-win-x64"

if not exist "%PORTABLE_NODE%\node.exe" (
  echo.
  echo Node.js was not found at:
  echo %PORTABLE_NODE%
  echo.
  echo Install Node.js from https://nodejs.org/ and reopen PowerShell.
  popd
  exit /b 1
)

set "PATH=%PORTABLE_NODE%;%PATH%"
call "%PORTABLE_NODE%\npm.cmd" run dev -- %*

popd
endlocal
