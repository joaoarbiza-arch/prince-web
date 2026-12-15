# Prince Repuestos

Web de Rectificaciones Prince (Garibaldi 231, Artigas, Uruguay): catálogo de repuestos con pedido por WhatsApp (099 425 450) y servicio de rectificación de motores.

Es un sitio estático, sin programas ni base de datos:

| Archivo | Qué es |
| --- | --- |
| `index.html` | La página completa (diseño, buscador, carrito, contacto). |
| `catalogo.json` | La lista de repuestos: `[descripción, código PR-…, precio UYU, categoría, en stock 0/1, marca]`. |
| `_headers` | Ajustes de caché para Cloudflare Pages o Netlify. |
| `robots.txt` | Permite que Google indexe la web. |

## Publicar (Cloudflare Pages, gratis)

1. Entrá a https://dash.cloudflare.com y creá una cuenta gratis.
2. **Workers & Pages → Create → Pages → Connect to Git** y elegí este repositorio.
3. Framework preset: **None**. Build command: vacío. Output directory: `/`.
4. **Save and Deploy**. La web queda en `https://<nombre>.pages.dev`.
5. Para el dominio propio: en el proyecto, **Custom domains → Set up a custom domain**, y seguí los pasos.

Cada vez que cambie algo en este repositorio, la web se actualiza sola en uno o dos minutos.

## Actualizar precios o productos

Reemplazá `catalogo.json` por la versión nueva (en GitHub: abrir el archivo, ícono de lápiz o **Add file → Upload files**). No cambies los códigos `PR-…`: se usan para convertir los pedidos a códigos reales.
