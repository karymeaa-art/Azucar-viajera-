# Azúcar Viajera

Videojuego cozy de cocina y exploración, desarrollado con React, Vite y Phaser 3.

## Requisitos

- Node.js 20.19+ o 22.12+
- npm

## Desarrollo

```sh
npm install
npm run dev
```

Para validar la compilación y el estilo:

```sh
npm run build
npm run lint
```

## Estructura

- `src/App.jsx`: menú principal, pantallas de juego y sesión compartida de cocina.
- `src/components/MainMenu.jsx`: navegación del menú, transición y paneles de ajustes/créditos.
- `src/components/CharacterCreator.jsx`: creador visual de personaje y persistencia de apariencia.
- `src/components/KitchenInterface.jsx`: interfaz de cocina, recetario, despensa y pedidos.
- `src/components/GatheringMinigame.jsx`: recolección contextual y mercado local.
- `src/components/CookingMinigame.jsx`: secuencias de preparación y calidad por platillo.
- `src/components/ShopInterface.jsx`: mercado por categorías, compras y colocación de decoraciones.
- `src/components/QuestJournal.jsx`: misiones, recetas, habitantes, colecciones y negocio.
- `src/components/DialogueInterface.jsx`: conversaciones y regalos para los habitantes.
- `src/game/scenes/MenuScene.js`: escenario pixel art original del menú y animaciones ambientales.
- `src/game/Game.jsx`: configuración, montaje y limpieza del motor Phaser.
- `src/game/scenes/`: arranque, preparación de recursos, menú y mundo.
- `src/game/entities/Player.js`: personaje, orientación, animaciones y colisión.
- `src/game/character/`: opciones de apariencia, almacenamiento y spritesheets originales por capas de 128 × 128.
- `src/game/systems/`: movimiento, colisiones, interacción, recolección, clientes, recetas, inventario, cocina, economía, tienda, misiones, relaciones, decoración y guardado.
- `src/assets/sprites/traveler.svg`: recurso provisional anterior, conservado como referencia.
- `src/assets/`: imágenes, sprites, tilesets y audio.
- `public/assets/`: recursos estáticos servidos directamente por Vite.

El mapa, las casas, la vegetación, los clientes, los nodos de recolección, los cuatro habitantes y el food truck son arte provisional original generado localmente. El creador permite elegir base, peinado, color de cabello, color de ropa, atuendo y accesorio; compone ilustraciones SVG originales en capas y genera un spritesheet de 128 × 128 por fotograma. El personaje explora con WASD o flechas; al acercarse a recursos, mercado, food truck o habitantes, E abre la actividad correspondiente. J abre el diario de viaje. Los recursos recolectados se añaden al inventario y los nodos vuelven a crecer tras tres minutos, incluso si se cierra la pestaña.

En el food truck, tres recetas están disponibles inicialmente y dos se desbloquean mediante misiones y amistad. Cada receta conserva sus actividades propias (cortar, mezclar, batir, amasar, cocinar/hornear y decorar/armar/servir); la calidad normal, deliciosa o especial se registra por porción y afecta la recompensa y la reacción del cliente. El inventario, las monedas, los pedidos, las relaciones, las misiones, las mejoras y las decoraciones se guardan automáticamente en ranuras independientes versionadas en `localStorage`. Los utensilios comprados mejoran la calidad de recetas que utilizan la herramienta correspondiente. Las decoraciones adquiridas se pueden colocar en puntos predefinidos y aparecen en el mundo.

El menú principal aparece al iniciar. «Continuar» carga la partida más reciente o permite elegir una ranura si hay varias. «Nueva partida» solicita confirmación y crea otra ranura sin reemplazar las existentes; al confirmar el personaje, `BootScene`, `PreloadScene` y `WorldScene` se inician en la única instancia Phaser montada. Los nodos de recolección conservan su propio registro de regeneración local. No hay recursos de audio en el proyecto, por lo que no se reproducen sonidos y los controles de volumen permanecen deshabilitados. Las ilustraciones y sprites son provisionales y sustituibles por arte final. No se descargan recursos gráficos externos.

## Aplicación instalable y uso sin conexión

En producción, la aplicación se puede instalar desde el navegador y abrir en una ventana independiente. El Service Worker precarga el HTML, JavaScript, CSS, iconos y demás archivos compilados; los archivos locales de imágenes y fuentes se guardan con un límite de tamaño y caducidad. No se almacenan solicitudes de otros orígenes. Tras abrir el sitio en línea una vez, la interfaz y los recursos incluidos en la compilación pueden cargarse sin conexión; el juego no necesita servicios externos.

Las partidas y demás datos del jugador siguen guardándose en `localStorage` del mismo origen y no se eliminan al actualizar. Los controles PWA y los avisos de versiones nuevas aparecen en el menú, no encima de las pantallas de juego; las actualizaciones solo se aplican después de confirmarlas.

Para comprobar la instalación, publica `dist` mediante el workflow existente y abre `https://karymeaa-art.github.io/Azucar-viajera-/` por HTTPS. En navegadores compatibles aparecerá «Instalar Azúcar Viajera»; en Safari para iOS, abre Compartir y selecciona «Añadir a pantalla de inicio». GitHub Pages requiere conexión para recibir despliegues nuevos; una instalación sin conexión seguirá usando la versión almacenada hasta que vuelva la conexión.
