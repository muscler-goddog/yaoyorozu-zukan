@echo off
rem Yaoyorozu Zukan local preview (this PC only, not public)
cd /d "%~dp0"
if not exist ".venv\Scripts\python.exe" (
  echo Setting up .venv ...
  py -3 -m venv .venv || python -m venv .venv
  ".venv\Scripts\python.exe" -m pip install -q pillow
)
".venv\Scripts\python.exe" scripts\preview.py %*
pause
