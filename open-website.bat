@echo off
title Construction & Solution - Local Website Server
echo Starting Construction & Solution local web server...
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0server.ps1" -OpenBrowser
if errorlevel 1 pause
