# Páginas para negocios

Plantillas sencillas para sodas, verdulerías y negocios pequeños de Costa Rica: un **menú digital con pedidos por WhatsApp** y una **página web de una sola página**. Cada cliente se arma cambiando un solo archivo de datos.

**Demos en vivo:** https://youngd420.github.io/paginas-para-negocios/

| Demo | Enlace |
| --- | --- |
| Menú de una soda | [menu/soda-la-esquina](https://youngd420.github.io/paginas-para-negocios/menu/soda-la-esquina/) |
| Menú de una verdulería (precios por kilo) | [menu/verduleria-el-huerto](https://youngd420.github.io/paginas-para-negocios/menu/verduleria-el-huerto/) |
| Código QR para imprimir | [menu/qr.html](https://youngd420.github.io/paginas-para-negocios/menu/qr.html?n=soda-la-esquina) |
| Página de una sola página | [pagina/verduleria-el-huerto](https://youngd420.github.io/paginas-para-negocios/pagina/verduleria-el-huerto/) |

Los negocios de las demos son de ejemplo.

## Menú digital con pedidos por WhatsApp

- El cliente escanea un QR, busca o filtra por categoría y arma su pedido.
- Precios por unidad o por peso (medio kilo, kilo), productos agotados y horario con "abierto ahora".
- Recoger en el local o entrega a domicilio, con costo de envío, pedido mínimo y zona.
- Al enviar, abre WhatsApp con el pedido ya escrito y el total sumado, listo para el número del negocio.
- El carrito se guarda en el teléfono si el cliente cierra la página.
- `qr.html?n=carpeta` genera 4 tarjetas con el código QR para imprimir y poner en las mesas.

## Página de una sola página

Encabezado con botones de WhatsApp y de pedido, servicios, "por qué nosotros", horario de la semana con el día de hoy marcado, mapa de Google y botón flotante de WhatsApp.

## Cómo se arma un cliente nuevo

1. Copiar la carpeta de una demo (por ejemplo `menu/soda-la-esquina`) con el nombre del negocio.
2. Editar `datos.js`: nombre, colores, WhatsApp, horario, entrega y productos.
3. Subir los cambios: GitHub Pages publica solo.

Si `whatsapp` queda vacío, la página está en **modo demostración**: en vez de abrir WhatsApp muestra cómo le llegaría el pedido al negocio.

## Estructura

```
index.html                 catálogo de servicios
menu/menu.js, menu.css     motor del menú (igual para todos)
menu/<negocio>/datos.js    datos de cada negocio
menu/qr.html               tarjetas con QR para imprimir
pagina/pagina.js, .css     motor de la página de una sola página
pagina/<negocio>/datos.js  datos de cada negocio
servidor-local.ps1         servidor para probar en http://localhost:8090
```

Sin frameworks ni paso de compilación: HTML, CSS y JavaScript. Publicado con GitHub Pages.

Del mismo autor: [Caja para sodas](https://github.com/youngd420/caja-para-sodas), punto de venta que funciona sin internet.

---

## English summary

Lightweight, data-driven templates for small Costa Rican businesses: a mobile QR menu that builds a WhatsApp order (per-unit and per-weight pricing, delivery fees, minimum order, opening hours) and a one-page business website. Each client is configured through a single `datos.js` file. Vanilla HTML/CSS/JS, no build step, hosted on GitHub Pages.
