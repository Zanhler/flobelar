@echo off
cd /d "%~dp0"
start "" http://localhost:2370
python serve.py 2370
