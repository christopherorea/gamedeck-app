# Conectar GameDeck App con tu Google Sheet "Mis Juegos"

Tu Google Sheet **Mis Juegos** tiene fórmulas automáticas (`ARRAYFORMULA` para `ID_Juego`, `Categoria_Humor`, `ID_Wishlist`, y fórmulas por fila para `Restante_Hrs` y `Estatus`).  
El script `Code.gs` está hecho específicamente para **respetar esas fórmulas** y nunca sobreescribirlas.

## Pasos para desplegar (toma 2 minutos)

1. Abre tu hoja **Mis Juegos** en Google Sheets.
2. En el menú superior ve a **Extensiones → Apps Script**.
3. Borra el código de ejemplo que aparece en `Código.gs` y pega todo el contenido de `apps-script/Code.gs`.
4. *(Opcional)* Si quieres proteger tu API con contraseña, cambia `API_TOKEN: ""` por ejemplo a `API_TOKEN: "mi-clave-secreta"`.
5. Haz clic en **Guardar** (ícono de disquete o `Ctrl + S`).
6. Arriba a la derecha haz clic en **Implementar → Nueva implementación**.
7. En **Tipo**, selecciona **Aplicación web**.
   - **Descripción:** `GameDeck API v1`
   - **Ejecutar como:** `Yo` *(tu cuenta)*
   - **Quién tiene acceso:** `Cualquier usuario` *(necesario para que la app web pueda leer/escribir sin bloqueos de CORS; si pusiste `API_TOKEN`, nadie sin token podrá modificar datos)*.
8. Haz clic en **Implementar**, autoriza los permisos de Google Sheets la primera vez y copia la **URL de la aplicación web** (`https://script.google.com/macros/s/.../exec`).
9. En la app **GameDeck**, abre la pestaña **Conexión**, pega esa URL (y tu token si configuraste uno) y pulsa **Probar y Sincronizar**.
