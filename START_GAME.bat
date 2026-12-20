@echo off
if exist "%~dp0game\art\traveller.png" (
    start "" "%~dp0game\index.html"
) else (
    start "" "%~dp0game\index.html?base"
)
