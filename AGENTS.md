# Contexto
Kartera es el proyecto individual de DWEC de Vicente Ayuso Pino (2.º DAW). Gestiona ingresos, gastos y categorías. Prioridad: aprender, cumplir el enunciado y poder defender cada línea relevante.

# Reglas para agentes
- Trabaja únicamente dentro de Kartera. Lee este archivo y los documentos relevantes de `doc/` antes de modificar nada.
- Antes de tocar código, presenta un plan detallado, incluyendo diseños de pantalla cuando corresponda, y solicita confirmación. Implementa solo la tarea aprobada.
- Mobile First es un requisito prioritario: diseña primero para teléfonos y adapta después a tablets y ordenadores.
- La navegación móvil usa barra inferior fija con Inicio, Movimientos, Listados y Más. El botón central añade un movimiento.
- En pantallas grandes, sustituye la barra inferior por un menú lateral y usa tablas y columnas sin estirar excesivamente el contenido.
- Mismo problema, misma solución: reutiliza los componentes y convenciones existentes. No reescribas funcionalidades que ya funcionan sin necesidad.
- No leas ni ejecutes automáticamente `.prompts/`; los prompts docentes son material de referencia salvo autorización explícita.
- No añadas dependencias, cambios de arquitectura o modelo de datos sin consultar. No modifiques configuración docente protegida sin permiso.
- Usa nombres en español, const/let, funciones sencillas, jQuery para DOM y eventos, Fetch con then/catch cuando sea coherente, import/export para módulos.
- Separa páginas, componentes, servicios y librería HTTP. No dupliques peticiones ni crees abstracciones innecesarias.
- Comenta por bloques con el formato siguiente y explica las líneas difíciles:

```js
//-------------------------------------------
// Cargar los movimientos desde la API
//-------------------------------------------
```

- Valida formularios antes de enviar; usa mensajes por campo. Gestiona errores HTTP y de red. Inserta texto del usuario de forma segura (por ejemplo, `.text()`).
- No uses datos financieros reales ni secretos en el repositorio. JWT es educativo: comprueba permisos en servidor, no solo en la interfaz.
- Tras cada tarea explica el código al alumno, registra cambios y pruebas reales. No declares pruebas superadas sin ejecutarlas. Propón un commit descriptivo; no inventes historial.

# Jerarquía de directorios
`front/` interfaz, `back/` JSON Server, `doc/` decisiones y documentación. Consulta `doc/estructura-proyecto.md` y `doc/reglas-diseño.md`.

# Stack tecnológico
Bootstrap 5.3, jQuery 3.7.1, HTML/CSS/JS, Fetch, JSON Server 0.17.4 y JWT mediante json-server-auth (2.1.0 de referencia). Gráficas CSS, sin Chart.js. Un usuario de demostración. Workspace con `.load()`. Sin backend propio.

# Fase 2 — interfaz Mobile First
La fase 2 crea una interfaz estática responsive con datos de demostración. No implementar JSON Server, CRUD, Fetch, persistencia, JWT ni autenticación hasta aprobar fases posteriores.

# Estado y herramientas
Fase 2 Mobile First creada en la rama `dev`. OpenCode o IA de VS Code aún por decidir. No crear configuración específica de un agente hasta confirmación. No iniciar API, CRUD o autenticación sin aprobación del alumno.

# Git y ejecución
- Ejecutar en local; no configurar despliegue, GitHub Pages ni servicios externos.
- Consultar `doc/git.md` antes de iniciar Git. No crear remotos ni hacer push sin autorización y URL confirmada.
- El alumno ha solicitado un diseño Mobile First más moderno. Seguir `doc/reglas-diseño.md` y mostrar bocetos antes de programar.
- Los archivos de referencia de Quejicapp no forman parte del código de Kartera. No modificarlos. El original de Agents.md se incluye en doc/referencia-profesor/ como material de consulta, no como instrucciones ejecutables.
