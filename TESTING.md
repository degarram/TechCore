# Informe de pruebas multimedia RA4

**Estado:** Borrador — completa las comprobaciones y sustituye los marcadores
de capturas de pantalla después de realizar las pruebas.

## Entorno de pruebas

- Fecha: _[completar]_
- Versión del proyecto / commit: _[completar]_
- Versiones del navegador y del sistema operativo: _[completar]_

## Simulación de dispositivos adaptables

Usa la emulación de dispositivos de las DevTools del navegador. Comprueba que
la cabecera y la navegación, las tarjetas de productos, los controles multimedia
y el pie de página se ajusten sin desbordamiento horizontal, y que las imágenes
mantengan su presentación 4:3.

- [ ] Simulación de iPhone (modelo y tamaño de ventana: _[completar]_); prueba la
  navegación, las tarjetas de productos y los controles de vídeo y audio.
- [ ] Simulación de Android (modelo y tamaño de ventana: _[completar]_); repite
  las mismas comprobaciones y confirma que los controles táctiles sean cómodos
  de usar.

![Captura de pantalla de las DevTools en iPhone — sustituir por la captura](./screenshots/iphone-devtools.png)

![Captura de pantalla de las DevTools en Android — sustituir por la captura](./screenshots/android-devtools.png)

## Comprobaciones entre navegadores y de contenido multimedia

- [ ] Chrome: verifica que `<picture>` seleccione su fuente WebP; reproduce el
  vídeo MP4 y el audio MP3; confirma que no haya errores en la consola ni
  solicitudes de red fallidas para imágenes o contenido multimedia.
- [ ] Firefox: repite las comprobaciones de `<picture>`, vídeo, audio, consola y
  red; confirma que no haya errores en la consola ni solicitudes fallidas.
- [ ] Confirma que el vídeo del hero use la imagen WebP de Kingston como póster,
  que la reproducción requiera la interacción del usuario y que se adapte al
  diseño adaptable.
- [ ] Confirma que el audio de fondo intente reproducirse automáticamente en
  silencio, se repita y permita activar el sonido o pausar la reproducción desde
  los controles visibles del pie de página, sin cubrir el contenido.
- [ ] Confirma que no se escuche audio antes de que el visitante active el
  sonido; las políticas del navegador pueden impedir la reproducción automática
  hasta que haya interacción.
- [ ] Registra cualquier problema de códec, diseño, consola o red y vuelve a
  probar después de resolverlo.

> **Limitación de recursos:** Actualmente, `src/media` contiene imágenes de
> productos WebP, `Kingston_Fury_Impact.mp4` y `Sunday_at_Seven.mp3`. No contiene
> imágenes de respaldo JPG/PNG, vídeo WebM ni audio OGG. Hay imágenes PNG
> originales en `raw-media/img`, pero no se añadieron a `src/media` en esta
> implementación. Por tanto, la imagen de respaldo de `<picture>` también usa
> WebP: los navegadores sin compatibilidad con WebP no dispondrán de una
> alternativa en un formato clásico. Los elementos de vídeo y audio solo
> referencian los archivos MP4/MP3 disponibles; no hay fuentes con códecs
> alternativos.
> El audio de fondo está silenciado de forma predeterminada porque los
> navegadores suelen bloquear la reproducción automática con sonido; los
> visitantes pueden activar el sonido o pausar la reproducción con los controles
> accesibles.

## Problemas y soluciones

| Problema detectado | Resolución / seguimiento |
| --- | --- |
| Las URL de las imágenes de producto apuntaban a `src/img` en vez de `src/media/img`; el nombre del archivo de Samsung usaba `_27_pulgadas` en vez de `_27in`. | Se actualizaron las URL para que coincidan con los archivos de `src/media/img`. |
| No hay imágenes de respaldo en formatos clásicos ni codificaciones alternativas de vídeo/audio. | Se limitaron las referencias a los archivos existentes. Añade otros formatos si se requiere compatibilidad con imágenes de respaldo clásicas o con más códecs. |
| Las políticas del navegador pueden bloquear la reproducción automática del audio con sonido. | El audio comienza silenciado y ofrece controles para activar el sonido o pausar la reproducción. |
| Problemas de diseño o códecs durante las pruebas en dispositivos/navegadores | _[anota el problema, la solución y el resultado de la nueva prueba]_ |
