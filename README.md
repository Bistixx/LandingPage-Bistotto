# Mi Tienda Online - E-commerce React

## Descripción
Proyecto de e-commerce desarrollado con React que incluye los componentes básicos para una landing page.

## Componentes Implementados

### NavBar
- Barra de navegación con logo personalizado
- Enlaces de navegación (Inicio, Productos, Categorías, Nosotros, Contacto)
- Integración del CartWidget
- Diseño responsive con Bootstrap

### CartWidget
- Widget del carrito de compras
- Icono SVG personalizado
- Badge con contador (actualmente en 0)
- Integrado en la NavBar

### ItemListContainer
- Contenedor principal que mostrará el catálogo de productos
- Utiliza props para recibir mensajes personalizados
- Muestra productos de ejemplo con cards
- Sección de características de la tienda
- Diseño responsive y moderno

## Tecnologías Utilizadas
- React 18.2.0
- React Bootstrap 2.8.0
- Bootstrap 5.3.0
- CSS personalizado

## Instalación y Ejecución

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar el proyecto:
```bash
npm start
```

3. Abrir en el navegador:
```
http://localhost:3000
```

## Estructura del Proyecto
```
src/
├── components/
│   ├── NavBar.js          # Barra de navegación
│   ├── CartWidget.js      # Widget del carrito
│   └── ItemListContainer.js # Contenedor de productos
├── App.js                 # Componente principal
├── App.css               # Estilos personalizados
├── index.js              # Punto de entrada
└── index.css             # Estilos globales
```

## Características Implementadas
- ✅ Componente NavBar con logo y navegación
- ✅ Componente CartWidget integrado en NavBar
- ✅ Componente ItemListContainer con props
- ✅ Uso de props para mensaje de bienvenida
- ✅ Estilos con Bootstrap y CSS personalizado
- ✅ Diseño responsive y moderno
- ✅ Animaciones y efectos visuales