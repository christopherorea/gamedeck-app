# GameDeck Hub

Aplicación web phygital para gestionar tu backlog de videojuegos (`Mis Juegos`), visualizar tarjetas NFC (`NTAG215`), elegir qué jugar según tu humor/energía y sincronizar bidireccionalmente con Google Sheets mediante Google Apps Script.

## Inicio rápido en local

```bash
python server.py
```

Abre `http://localhost:8801` (o `http://127.0.0.1:8801`).

## Conectar con Google Sheets

Sigue los pasos en [apps-script/INSTRUCCIONES_DEPLOY.md](apps-script/INSTRUCCIONES_DEPLOY.md) para desplegar `apps-script/Code.gs` dentro de tu hoja **Mis Juegos** y pegar la URL en la pestaña **Conexión**.
