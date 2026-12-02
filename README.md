# Metro Play · Administración PT102

Juego independiente: https://arqalegon.github.io/metro-play-pt102/

## Mapa pixel art y acceso a modelos

La portada es un entorno RPG en pixel art: robot con movimiento por teclado, clic y controles táctiles, cámara de seguimiento, colisiones y rutas hasta once destinos. Diez edificios disponen de modelos 3D locales; PT102 conserva cinco misiones y el progreso previo. PT110 permanece pendiente. El plano de la versión 6 se conserva en atlas.html.

El arte de la versión 7 se generó con Higgsfield usando vistas de los diez modelos BIM como referencia: estudio arquitectónico y mapa de juego. Se conservan formas y rasgos principales, pero la distribución y la ambientación son ilustrativas, sin escala topográfica ni verificación fotográfica de acabados. arte.html permite comparar las referencias y la interpretación.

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

## Correcciones v8

El enlace Mapa del encabezado de PT102 recibe clic y toque. Tres trenes se animan en una capa de la portada jugable, independientemente del video de presentación. La animación se pausa con los diálogos, la pestaña oculta, la preferencia de movimiento reducido y la presencia del jugador en el cruce ilustrado. Las misiones y las claves de progreso no cambian.


## V9 — Implantación BIM y exteriores simulados
Diez modelos comparten origen [86550,2541.5,-105450], rotación -atan2(.504612267,.8633461) y escala 2.7 px/m. `site-layout.json` conserva límites y anclas nativas; no hay desplazamientos individuales. PT110 queda pendiente. Los accesos son puntos de interacción del juego, no puertas certificadas.
La máscara de `site-native-v9.png` limita la pintura Higgsfield (`629b023a-93df-4142-9fe4-5d2833c95a6c`) a las siluetas del modelo. Vías, trenes, andenes peatonales y paisajismo son simulados; no representan diseños ferroviarios ni estado construido.


## V10 — Vías tomadas del plano VZ0
Fuente: L1T1-5810-101-CON-CN-GEN-PL-0001_VZ0.pdf; tablas de las páginas PDF 12–21 (láminas 11–20). Se extraen 1.341 puntos en 37 tablas/tramos, incluida VP (181 puntos) y VC. El sistema PDF X=norte / Y=este se transforma a GLB [este, altura, -norte], aplicando exactamente la rotación y origen comunes de los edificios. El encuadre se amplía 432 px a la izquierda y 96 px arriba; no se alteran las posiciones relativas BIM.
`rail-layout.json` preserva código, página, columna cuando corresponde, identificador de punto, coordenadas y hash de la fuente. Se interpola entre puntos próximos de cada tabla para esquematizar los tramos. Las conexiones no tabuladas no se inventan: el esquema no representa una red operativa continua ni sustituye el documento. Se omite la fila P41 sin coordenadas en la tercera tabla de página 18; la tabla AI1 duplicada en página 21 se dibuja una sola vez.
Los tres trenes animados siguen VP, E8 y MP3. Su escala, velocidad y operación son simuladas. Andenes y paisajismo continúan siendo ambientación.


## V11 — Empalmes y estética del material rodante
Se completan 61 empalmes y aproximaciones a fachadas mediante curvas tangentes, con autorización del usuario. `junctions` distingue cada tramo inferido y conserva intactos los 1.341 puntos originales. Se mantienen topes en los finales de vía. La descripción de falta de empalmes de V10 queda superada por esta versión. Se reutiliza el sprite pixel art detallado de V7/V8, con vagones articulados que giran sobre las curvas.


## V12 — Flota y articulaciones
23 trenes animados según la cantidad indicada por el usuario. Recorridos continuos sobre líneas y empalmes existentes, con inversión en extremos. Sprite original dividido en cuatro coches por sus uniones, orientación común para evitar inversiones y fuelles entre extremos. Flota y movimientos simulados; no inventario operativo.


## V13 — Distribución de flota
10 trenes circulando y 13 estacionados sobre las vías. Se conservan los 23 trenes y su diseño.


## V14 — Acabado del atlas original
Texturas de asfalto y andenes, bancas, luminarias, árboles y jardineras reutilizados del atlas ilustrado original. Mayor detalle de balasto, durmientes y rieles; sombras bajo edificios. Geometría BIM, líneas y recorridos idénticos a V13. Se conservan diez trenes circulando y trece estacionados. Mobiliario y paisajismo simulados.


## V15 — Misión 01: Gemas ferroviarias
Diez objetos únicos generados en Higgsfield (job 3d1f88eb-f1d0-4375-96e9-dbb655ae82a6). Una ubicación aleatoria en cada uno de diez sectores, sobre la red accesible y fuera de edificios, rieles y árboles. E o botón táctil para recoger; 100 XP por gema y 250 XP de cierre. Colección, semilla y progreso persistidos bajo metro-patio-gems-v1; misma distribución al recargar. Bitácora, pistas por zona y nueva búsqueda con confirmación.
Administración PT102 solo se habilita al reunir diez gemas distintas; su enlace directo también verifica el requisito. Los XP del mapa se muestran en Administración. Se conservan las misiones administrativas existentes.
Alcance de esta entrega: únicamente la misión 01 y su enlace con Administración. El ensamblaje de seis coches en Cocheras, los ensayos de Vía de pruebas y la combinación de Lavado descritos en el encargo quedan para las siguientes entregas; no se presentan como implementados.


## v16 · Tesoros del Metro
Misión 1 adaptada al documento de trabajo para 8–17 años. Dos niveles persistentes: Explorador (brillo y flecha) y Experto (temperatura, sin brillo, textos técnicos). Diez objetos distribuidos en diez zonas accesibles, cuatro familias por color, álbum y dato tras recoger, guía de bienvenida y cinco casillas de progreso. Se conservan las colecciones v15 y sus XP. Reiniciar permite elegir otro nivel. La duración 5–8 minutos es orientativa, no medida con usuarios.
El archivo mission-design-v16.txt conserva la reformulación de las cinco misiones y validaciones pendientes. Solo se implementó la nueva misión 1; Administración sigue ofreciendo las actividades anteriores. Las casillas 2–5 no se marcan completadas por actividades anteriores que no corresponden al nuevo diseño. Las afirmaciones específicas de numeración, operación y lavado requieren validación técnica. Los datos del álbum son explicaciones educativas generales, pendientes de revisión por Metro. Se reutiliza el atlas Higgsfield existente.


## v17 · ¿Quién hace funcionar el Metro?
Administración se convierte en cinco puestos educativos: atención/seguridad, operación/control, convivencia, ingeniería/mantenimiento y entorno. Explorador tiene 10 acciones y 4 casos; convivencia es un encuentro guiado sin pregunta adicional para respetar el límite de cuatro casos del documento. Experto tiene 12 acciones y 8 casos, con colaboración entre oficios. Se hereda el nivel del mapa al iniciar y se conserva durante el recorrido. Solo Explorador muestra hologramas; ambos mantienen minimapa y guías 3D. La voz utiliza clips de Higgsfield / Seed Audio (Karen y Grady) y puede desactivarse; en Experto empieza desactivada si no hay preferencia guardada.
La caja permanece visible y bloquea su propia huella: se reporta, nunca se retira. Pistas tras 1/2 errores, sin descontar puntos. Tres credenciales y datos para el álbum. Cada caso otorga 100 XP una sola vez; completar otorga 250 XP una sola vez. Explorador suma 650 XP; Experto 1050 XP. Repetir en otro nivel solo suma casos nuevos. Los premios de las actividades v16 permanecen en su almacenamiento histórico, pero no se convierten automáticamente en credenciales nuevas.
Cocheras queda señalado en el mapa con acceso ganado y pantalla Próximamente; no se anuncia una misión de ensamblaje aún inexistente. El futuro módulo podrá consultar awardedSummary().complete para reconocer el acceso ya ganado. La integración de credenciales dentro del ensamblaje sigue pendiente.
Higgsfield generó la ilustración y el video opcional de bienvenida. No sustituyen ni alteran la geometría IFC jugable. Proveniencia en assets/art-provenance.json.
Validaciones pendientes: oficios, casos, respuestas y datos del álbum por Metro; ensayo con 5–6 jugadores de 8–17 años. Se registra tiempo activo aproximado, errores y decisiones en el JSON descargable, sin datos personales. No se afirma cumplir las metas de 5–8/10 minutos sin prueba real.

### Voces v17
Diálogos generados en español con Higgsfield / Seed Audio: Karen para Convivencia y Supervisión ambiental; Grady para Atención, Operación e Ingeniería. Los perfiles no acreditan acento bogotano; ese requisito queda pendiente de validación auditiva. Clips locales, sin credenciales ni conexión a proveedores durante el juego. La voz del navegador se sustituye para los casos de v17. Se conserva el audio de las versiones históricas sin usarlo en los casos nuevos.
