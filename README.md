# Prince Repuestos

Web de Rectificaciones Prince (Garibaldi 231, Artigas, Uruguay): catálogo de repuestos con pedido por WhatsApp (099 425 450) y servicio de rectificación de motores.

Es un sitio casi estático: los archivos de abajo, más un pequeño programa (`worker.js`) que traduce los pedidos a códigos de Selvir.

| Archivo | Qué es |
| --- | --- |
| `public/index.html` | La página completa (diseño, buscador, carrito, contacto). |
| `public/vehiculos.js` | Las marcas y modelos de la pestaña "Por vehículo". El modelo se reconoce leyendo la descripción del repuesto; para sumar un modelo, agregalo a la lista de su marca. |
| `public/catalogo.json` | La lista de repuestos: `[descripción, código PR-…, precio UYU, categoría, en stock 0/1, marca]`. |
| `public/_headers` | Ajustes de caché para Cloudflare Pages o Netlify. |
| `public/robots.txt` | Permite que Google indexe la web. |
| `public/pedido.html` | Página privada (con PIN) que muestra los códigos de Selvir de un pedido. |
| `worker.js`, `wrangler.toml`, `package.json` | El programa de Cloudflare que sirve la web y hace la traducción. |

## Publicar (Cloudflare Pages, gratis)

1. Entrá a https://dash.cloudflare.com y creá una cuenta gratis.
2. **Workers & Pages → Create → Pages → Connect to Git** y elegí este repositorio.
3. Framework preset: **None**. Build command: vacío. Output directory: `/`.
4. **Save and Deploy**. La web queda en `https://<nombre>.pages.dev`.
5. Para el dominio propio: en el proyecto, **Custom domains → Set up a custom domain**, y seguí los pasos.

Cada vez que cambie algo en este repositorio, la web se actualiza sola en uno o dos minutos.

## Actualizar precios o productos

Reemplazá `public/catalogo.json` por la versión nueva (en GitHub: abrir el archivo, ícono de lápiz o **Add file → Upload files**). No cambies los códigos `PR-…`: se usan para convertir los pedidos a códigos reales.

## Pedidos con códigos de Selvir

Cada pedido que llega por WhatsApp trae al final un link **Ref. del pedido**. Al tocarlo se abre `/pedido` con los códigos de Selvir listos para copiar. La primera vez pide el PIN; después lo recuerda en ese celular.

Para que funcione hay que cargar dos secretos en Cloudflare (**Workers & Pages → prince-repuestos → Settings → Variables and Secrets → Add**, tipo *Secret*):

- `CLAVE`: la clave de traducción (la misma de la página privada de códigos).
- `PIN`: el PIN que quieras usar para abrir los pedidos.

Nunca escribas la clave ni el PIN en este repositorio: es público.
