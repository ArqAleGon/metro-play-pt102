# Metro Play · Administración PT102

Juego independiente: https://arqalegon.github.io/metro-play-pt102/

## Mapa pixel art y acceso a modelos

La portada es un mapa cenital ilustrado con 11 edificios, trenes animados y maquinaria. Es esquemático y no tiene escala topográfica. Diez edificios abren sus GLB locales en un visor con giro, zoom y vista superior; PT110 no tiene geometría disponible. PT102 conserva el recorrido jugable en `pt102.html`, sus cinco misiones y sus claves de guardado. El botón Mapa permite regresar. La animación puede pausarse y respeta la preferencia de movimiento reducido. La lista de edificios permite selección por teclado.

## Cinco misiones · tres niveles y terraza

1. Un acceso seguro: abrir acceso, recoger encargo, documentar y despejar una obstrucción simulada, entregar registro.
2. Explora el segundo nivel: localizar la escalera occidental, subir sus dos tramos y explorar el corredor superior.
3. Regresa y convive: resolver un reto de cultura ciudadana en el nivel 2 y bajar al control de visita.
4. Explora el tercer nivel: asciende por la escalera occidental, reconoce el corredor y documenta el recorrido.
5. Descubre la terraza: asciende a cubierta, observa desde el recorrido y registra el compromiso de cuidado.

Geometría IFC conservada. El avatar se apoya en pisos y peldaños originales; los bordes sin apoyo se bloquean. Puertas interiores con apertura simulada por proximidad. Rutas holográficas derivadas del muestreo de pisos y obstáculos; minimapa por nivel. No representa certificación de accesibilidad, aceptación de obra ni procedimiento operativo.

## Personajes y audio

Robot articulado y dos guías volumétricos 3D, interpretaciones estilizadas de las imágenes suministradas por el usuario. Los retratos originales permanecen en los diálogos. Los guías orientan su mirada hacia el jugador y gesticulan al hablar.

22 diálogos sintéticos en español generados con las voces instaladas Microsoft Raul y Microsoft Sabina Desktop, incluidos como WAV. No requieren un servicio de voz ni conexión adicional. Subtítulos, repetición y control de voz. Música ambiental sintetizada original, con mayor nivel de mezcla y volumen inicial 80%; se atenúa durante los diálogos. La actualización eleva el volumen anterior una sola vez, respetando el silencio voluntario. Música y voz se pausan al ocultar la pestaña.

## Controles y progreso

WASD/flechas: caminar. Shift: correr. Arrastrar: mirar. E: acción. G: hablar. F: cámara. Móvil: controles táctiles, arrastrar y botones de acción. Plano amplía el minimapa; Sonido permite ajustar volumen, música, efectos y voz.

2500 XP y siete insignias. Cada premio se recibe una sola vez. Progreso guardado en este navegador; la actualización conserva las acciones y puntos anteriores. Reiniciar las misiones conserva premios; borrar los datos del navegador borra el progreso. Sin cuentas ni clasificación en servidor.

## Ejecución local

Desde esta carpeta: `python -m http.server 8788`. Abrir http://localhost:8788/. Todos los modelos y recursos están incluidos. No depende del sitio GD.

Las referencias visuales pertenecen a sus titulares; su inclusión no concede derechos adicionales. Créditos de recursos anteriores: models/ATTRIBUTIONS.txt y licencias en vendor/.



La versión 5 conserva los 10 objetivos completados de la versión anterior y añade 6 objetivos, 1.000 XP y dos insignias. Total: 2.500 XP y siete insignias, incluidas las visitas a los guías.
