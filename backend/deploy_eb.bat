@echo off
set PYPATH=C:\Users\barai\AppData\Local\Python\pythoncore-3.14-64
set PATH=%PYPATH%;%PYPATH%\Scripts;%PATH%
cd /d C:\xampp\htdocs\foreveryoung\backend
eb deploy foreveryoung-env
