# Cumbre Matemática

Juego web para entrenar resolución de problemas tipo olimpiada, desde 6° básico (Chile). No solo evalúa: construye habilidades.

## Cómo está organizado
Cada **campamento** trabaja una técnica (sumar en parejas, contar sin repetir, buscar el ciclo, restos y múltiplos, partes iguales, contar combinaciones, probabilidad, contar figuras con orden). Cada campamento tiene:

1. **Técnica:** lección corta y opcional, con la idea y un ejemplo. Se puede repasar desde la ayuda.
2. **Practica:** problemas de andamiaje sencillos (respuesta escrita).
3. **Sube:** problemas de andamiaje más exigentes (respuesta escrita y justificación).
4. **Cumbre:** problema del CMAT (alternativas y justificación).

La ayuda nunca entrega la respuesta: primero pregunta qué le pasa al estudiante (diagnóstico) y luego le hace preguntas guía.

## Contenido
Todos los problemas están en `contenido.js`. Los problemas de cumbre marcados `provisional:true` son de reemplazo hasta cargar problemas reales del CMAT.
Al cambiar el contenido, sube `VERSION` en `sw.js` para que las apps instaladas se actualicen.

## Cómo instalarla
Abre https://maduarte.github.io/cumbre-mat/ y:
- **Android (Chrome):** toca «Instalar app» en el aviso de la página, o el menú ⋮ → «Instalar app» / «Agregar a pantalla principal».
- **iPhone o iPad (Safari):** botón Compartir → «Agregar a pantalla de inicio».
- **Computador (Chrome o Edge):** ícono de instalar a la derecha de la barra de direcciones.

Después de abrirla una vez funciona sin internet. Los avances se guardan en cada dispositivo; si se borran los datos del navegador, se pierden.

## Fuentes
Los problemas de cumbre corresponden al Campeonato Escolar de Matemáticas (CMAT); los de andamiaje son de elaboración propia.

Fuentes tipográficas Baloo 2 y Nunito (SIL Open Font License), incluidas en `fonts/`.
