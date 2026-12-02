# LADERA — CORE 001 (sitio estático)
1. **GitHub Pages:** sube estos archivos a un repositorio → Settings → Pages → Deploy from branch (main, /root).
2. **Registros (Google Sheets):** crea una hoja → Extensiones → Apps Script → pega `apps-script.gs` → Implementar como aplicación web (cualquier usuario) → copia la URL `/exec` en `formEndpoint` dentro de `index.html`.
3. **Todo lo editable** está en el bloque `CONFIG` de `index.html`: WhatsApp, Instagram, precios, piezas por talla, pago, entrega y la fecha de apertura.
4. La venta se abre sola el jueves 3 de diciembre de 2026 a las 20:00 (hora CDMX). Antes de esa hora la página es solo lista de espera.
5. Métricas: la página emite eventos (`hero_cta`, `product_click`, `whatsapp_click`, `lead_submit`) a GA4, Meta Pixel o Plausible si pegas su código en el `<head>`. Usa enlaces con `?utm_source=instagram` en tu bio e historias.
