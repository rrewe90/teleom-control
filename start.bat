@echo off
echo Iniciando Telecom Tasks App...
echo.
echo Iniciando servidor backend...
start "Backend Server" cmd /k "cd server && npm run dev"
echo.
echo Aguardando 3 segundos para o servidor inicializar...
timeout /t 3 /nobreak >nul
echo.
echo Iniciando cliente frontend...
start "Frontend Client" cmd /k "cd client && npm start"
echo.
echo Aplicativo iniciado!
echo - Backend: http://localhost:5000
echo - Frontend: http://localhost:3000
echo.
echo Pressione qualquer tecla para fechar esta janela...
pause >nul
