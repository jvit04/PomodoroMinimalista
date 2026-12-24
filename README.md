# Focus Station

**Planifica tu día, concéntrate y recupera tu atención.**

![Versión](https://img.shields.io/badge/versión-3.1.2-10b981) ![JavaScript](https://img.shields.io/badge/JavaScript-nativo-F7DF1E) ![PWA](https://img.shields.io/badge/PWA-offline-555555)

Focus Station nació como un temporizador Pomodoro minimalista y evolucionó hacia una estación personal de concentración y planificación. Su objetivo es reducir las distracciones sin añadir servicios de fondo, cuentas ni dependencias innecesarias.

[**Abrir Focus Station en GitHub Pages**](https://jvit04.github.io/PomodoroMinimalista/) (requiere habilitar Pages en el repositorio).

## Funcionalidades

- Temporizador configurable: concentración, descanso corto y descanso largo.
- Categorías de tiempo reutilizables para estudio, juegos, trabajo y otras actividades.
- Campana de atención con intervalos aleatorios y volumen ajustable.
- Avisos sonoros diferenciados para los cambios de fase.
- Agenda diaria con bloques arrastrables y asociación al temporizador.
- Frases motivadoras rotativas y modo inmersivo.
- Estadísticas personales, perfiles de concentración y bandeja de distracciones.
- Música de YouTube opcional (requiere Internet).
- Guardado automático, recuperación de sesiones y respaldos JSON.
- PWA con funcionamiento offline después de la primera carga correcta.

## Arquitectura

HTML, CSS y JavaScript nativos. Web Audio API para los sonidos, LocalStorage para los datos y Service Worker / Cache API para el modo offline. No requiere backend, base de datos externa, frameworks ni compilación.

```text
index.html              Interfaz y lógica
manifest.webmanifest    Configuración PWA
sw.js                   Caché offline
icons/                  Iconos de instalación
README.md               Documentación
```

## Ejecutar localmente

```bash
git clone https://github.com/jvit04/PomodoroMinimalista.git
cd PomodoroMinimalista
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [http://127.0.0.1:8000/](http://127.0.0.1:8000/). Python solo sirve los archivos estáticos; no es un backend de la aplicación.

## Publicación e instalación

En GitHub, abre Settings → Pages, selecciona Deploy from a branch y la rama principal con la carpeta `/ (root)`. Una vez publicado, abre el sitio con HTTPS y verifica el estado offline en Herramientas → Datos. Si el navegador admite instalación PWA, utiliza su opción de instalación; de lo contrario, úsala en una pestaña.

## Datos

- LocalStorage, sin cuenta y sin servidor. El origen del navegador (protocolo,
  dominio y puerto) determina dónde se guardan los datos. Si la versión 3.0 o 2.1 estaba en el mismo origen, 3.1 importa sus datos en una clave nueva sin borrar los anteriores.
- Herramientas > Datos permite exportar e importar un JSON. Importar sustituye
  los datos actuales tras confirmación. Haz una copia antes de cambiar de origen
  o de borrar los datos del sitio. No hay sincronización automática.
- El historial de concentración empieza con v3. Registra la duración de
  los pomodoros terminados, excluyendo descansos, reinicios y bloques saltados.
  Los bloques completados antiguos se conservan en la agenda pero no se
  inventa un historial de sesiones.
- Los perfiles guardan los ajustes de trabajo, descanso, campana y enlace de
  YouTube; seleccionar un perfil no inicia la música.
- El modo inmersivo puede activarse manualmente o automáticamente desde Ajustes.
- Los datos no se envían a ningún servidor. YouTube sí utiliza Internet.

## Persistencia silenciosa (3.1)

- El temporizador se guarda al iniciar, pausar y cambiar de fase, y cada 15 segundos durante una sesión activa; también al ocultar o cerrar la página (cuando el navegador permite ejecutar el evento). Al regresar queda en pausa con la última posición guardada. Un cierre inesperado puede perder hasta aproximadamente 15 segundos de progreso guardado, o más si el navegador suspendió la pestaña. El tiempo cerrado no se contabiliza.
- En Herramientas > Datos se puede solicitar una sola vez la protección del almacenamiento del navegador. Es opcional y depende del navegador y contexto seguro. No impide el borrado manual de datos.
- Hasta siete instantáneas de días de uso (más una previa a importar/restaurar), rotadas automáticamente con un presupuesto total de 1.2 millones de caracteres JSON. Las copias no se generan cada 15 segundos, sino al guardar cambios relevantes. En caso de falta de espacio se conservan menos. Las internas comparten el almacenamiento del sitio: no sustituyen una copia externa.
- La restauración requiere confirmación. Si el dato principal está dañado se intenta recuperar la última copia válida y conservar el dato dañado. Si no hay copia válida, no se sobrescribe automáticamente.
- Usa una sola pestaña de Focus Station para evitar conflictos; la aplicación detecta cambios de revisión realizados en otra ventana e impide que la pestaña desactualizada siga guardando.
- Para actualizar una instalación PWA, abre el sitio con conexión y cierra/reabre sus pestañas para que el service worker nuevo tome control. No borres datos del sitio para actualizar. Al cambiar de origen o perfil, exporta e importa una vez desde el origen previo.

## Avisos de cambio de fase (3.1.1)

- En Ajustes, los avisos de enfoque y descanso tienen un volumen independiente (80% por defecto) y botones de prueba. 0% silencia solo los avisos.
- Los cambios de fase reproducen secuencias distinguibles sin conexión. La campana aleatoria conserva su propio volumen. No se cambia el almacenamiento de la versión 3.1.

## Categorías de tiempo (3.1.2)

- Los presets 25/5 y 50/10 conservan sus descansos largos de 15 y 30 minutos.
- Desde el selector del temporizador, elige una categoría guardada. En **Gestionar** puedes crear, renombrar, editar o eliminar categorías. Las nuevas categorías se guardan y puedes seleccionarlas desde el selector.
- Se incluyen Juegos (45/5/15) y Trabajo (50/3/10) como ejemplos editables. Puedes eliminarlos si no los necesitas.
- Cada categoría guarda únicamente tres duraciones: actividad, descanso corto y descanso largo (cada cuatro sesiones completadas). Ajustes conserva la posibilidad de modificar las duraciones de la categoría activa.
- Las categorías no alteran la configuración de audio, campana, frases ni modo inmersivo. Los perfiles completos siguen disponibles en Herramientas.
- Cambiar de categoría o cambiar las duraciones de la categoría activa reinicia la fase actual, con confirmación si está en curso o tiene progreso. Las sesiones sin tarea de agenda se registran con el nombre de la categoría; los totales incluyen todas las actividades completadas.
- Se conserva la clave de almacenamiento de 3.1; los datos anteriores no se reemplazan por valores por defecto. Las categorías se incluyen en respaldos y se pueden recuperar sin conexión. Los respaldos previos sin categorías reciben los dos ejemplos iniciales.
- No es necesario cambiar de servidor ni añadir dependencias.

## Historial de versiones

| Versión | Cambios principales |
|---|---|
| 2.0–2.1 | Tiempos configurables, campana aleatoria, agenda, frases y mejoras de audio. |
| 3.0 | Modo inmersivo, estadísticas, perfiles, distracciones, respaldos y PWA. |
| 3.1 | Persistencia silenciosa, recuperación de sesiones y copias internas. |
| 3.1.1 | Avisos de fase diferenciados y volumen independiente. |
| 3.1.2 | Categorías de tiempo editables y selección rápida. |

## Autor

José Andrés Viteri Hoyos — [GitHub](https://github.com/jvit04) · [Portafolio](https://jvit04.github.io/)
