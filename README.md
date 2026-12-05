# Sabores Norteños

Sitio web para una MYPE gastronómica ficticia de Lambayeque, orientado a centralizar el catálogo y los pedidos en línea, mejorar su presencia digital y facilitar la atención al cliente.

## Objetivo
Reducir pedidos perdidos o mal registrados, mantener un catálogo visible y ofrecer una experiencia de pedido sencilla desde móvil o escritorio.

## Alcance

- Página de inicio con presentación del restaurante.
- Catálogo de productos con categorías y precios, cargado desde la API.
- Módulo **Mi pedido**: agregar y quitar productos, con total calculado.
- Registro del pedido en el servidor, con confirmación al usuario.
- Formulario de contacto validado en cliente y servidor.
- Aviso de privacidad con consentimiento explícito (casilla no premarcada).
- Consulta de pedidos protegida con API key.
- Diseño responsive y criterios básicos de accesibilidad.

## Stack

| Capa | Tecnología |
|---|---|
| Front-end | HTML5, CSS3, JavaScript (ES6+), Bootstrap 5.3 |
| Back-end | Node.js, Express |
| Datos | Archivos JSON (`fs`) |
| Herramientas | VS Code, Git y GitHub, nodemon, Postman |

## Estructura

```text
Proyecto-Desarrollo-Web/
├── index.html
├── pages/
│   ├── menu.html
│   ├── pedido.html
│   └── contacto.html
├── assets/
│   ├── css/styles.css
│   ├── js/
│   │   ├── app.js          carrito, precios y formulario de contacto
│   │   ├── catalogo.js     catálogo (GET /api/productos)
│   │   └── pedido.js       Mi pedido (POST /api/pedidos)
│   └── images/
├── server/
│   ├── server.js           servidor Express y archivos estáticos
│   ├── routes/
│   │   ├── productos.js
│   │   ├── pedidos.js
│   │   └── contactos.js
│   ├── middleware/
│   │   └── apiKey.js       autorización por API key
│   ├── utils/
│   │   └── almacen.js      lectura y escritura de JSON
│   └── data/
│       └── productos.json
├── .env_test               plantilla de variables de entorno
├── package.json
└── README.md
```

## Instalación y ejecución

Requiere Node.js 20.12 o superior.

1. Clonar el repositorio.
2. Instalar dependencias: `npm install`
3. Crear el archivo `.env` a partir de la plantilla: `Copy-Item .env_test .env` (en PowerShell) y cambiar `API_KEY` por una clave propia.
4. Iniciar el servidor: `npm run dev`
5. Abrir <http://localhost:3000>

El front-end lo sirve el mismo servidor Express, por lo que ya no se usa Live Server.
Los archivos `server/data/pedidos.json` y `server/data/contactos.json` se crean automáticamente y no se suben al repositorio.

## API REST

| Método | Ruta | Entrada | Respuesta | Acceso |
|---|---|---|---|---|
| GET | `/api/productos` | — | `200` lista de productos | Público |
| GET | `/api/productos/:id` | `id` numérico en la ruta | `200` producto · `400` id inválido · `404` no existe | Público |
| POST | `/api/pedidos` | JSON: `name`, `phone`, `notes` (opcional), `privacy` (`true`), `items` (`[{ id, quantity }]`) | `201` `{ id, total }` · `400` `{ errores }` | Público |
| POST | `/api/contacto` | JSON: `name`, `email`, `message`, `privacy` (`true`) | `201` `{ id }` · `400` `{ errores }` | Público |
| GET | `/api/pedidos` | Cabecera `x-api-key` | `200` lista de pedidos · `401` no autorizado | Con API key |

## Seguridad y privacidad

- Validación de todos los datos en el servidor (tipos, longitudes, formato).
- El total del pedido se calcula en el servidor con los precios del catálogo; los precios enviados por el navegador no se usan.
- Los archivos JSON se leen con nombres fijos, nunca con rutas armadas con datos del usuario (protección contra *path traversal*).
- La API key se guarda en la variable de entorno `API_KEY` y se compara en tiempo constante.
- Solo se piden los datos necesarios y con consentimiento explícito (Ley N° 29733).
- El repositorio no contiene `node_modules`, claves ni datos de clientes.

## Anexos

- Video demo: 
- informe final: https://docs.google.com/document/d/1X2MqRTa87qfU-fF1rqcNgR-lkJShmqGv/edit?usp=sharing&ouid=100183648397978686398&rtpof=true&sd=true

## Equipo
- Pedro Oria  | Product Owner
- Walter Vega | Desarrollador Front-en
- Max Lazaro  | Desarrollador back-end
- Diogo Jara  | QA y Documentación

## Uso de IA
Documentar las herramientas utilizadas, sus usos y cómo se verificaron las sugerencias, según las indicaciones del curso.