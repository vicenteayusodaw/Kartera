# Contexto
Estamos desarrollando la aplicación Quejicapp, una aplicación de gestión de quejas. 
Esta aplicación contará con una interfaz gráfica moderna, un diseño Movile-first de diseño responsive y funcionará correctamente en tabletas y ordenadores.

# Reglas para agentes
- Ignora por completo el directorio `.prompts`: no lo leas, no lo modifiques, no lo tengas en cuenta en búsquedas, análisis ni cambios.
- Antes de tocar nada, muestra siempre un plan detallado que incluya diseños de pantalla y solicita confirmación.
- Importante: mismo problema, misma solución. Siempre que un problema similar haya sido resuelto con anterioridad se seguirá el mismo enfoque.
- Importante: se priorizará la creación de componentes reutilizables sobre el código en línea.
- Importante: No abandones el directorio quejicapp-ajax-jsonserver

# Jerarquía de directorios
En este apartado se detalla lo que debe estar en cada directorio y archivo del proyecto.

- front: directorio que contiene la implementación del front. 
    ++ css: directorio donde deben almacenarse los archivos CSS de la aplicación.
    ++ js: directorio donde se van a almacenar los archivos javascript del proyecto.
    ++ js/componentes: almacenará implementaciones de componentes reutilizables.    
    ++ paginas: páginas web de cada una de las secciones de la aplicación.
- back: directorio que contiene la implementación del backend de la aplicación.
    ++ db.json: archivo de la base de datos. aquí es donde estarán las entidades gestionadas por la aplicación
    ++ routes.json: archivo de rutas de json-server. No modificar.
    ++ servidor-jwt.bat: script para arrancar json-server con soporte para jwt. No modificar.
    ++ servidor.bat: script para arrancar json-server. No modificar.
    ++ LEEME-JWT.md y LEEME.md: no modificar. Contienen documentación relacionada con json-server
- doc: directorio donde se almacena información sobre la aplicación y las decisiones tomadas. 
       guarda en este directorio toda la información que necesites. Esa información tiene que ser consultada
       siempre antes de hacer nada.
       ++ estructura-proyecto.md: almacena aquí toda la información necesaria relacionada con la jerarquía de directorios, los archivos que contiene y para qué sirven.
       ++ reglas-diseño.md: almacena en este archivo todas las decisiones de diseño que se hayan tomado de modo que puedas recordarlas. Lo que se almacene aquí tendrá valor de norma que ha de ser seguida a la hora de implementar nueva funcionalidad.       

# Stack Tecnológico
El fronend estará desarrollado con HTML, CSS y JavaScript únicamente. Se empleará Bootstrap para controlar el diseño del front y se podrán incluir bibliotecas o componentes de terceros implementados en JS si se considera necesario para satisfacer alguna necesidad previa consulta.

El backend utilizará json-server que ha sido previamente instalado. No hay que actualizar ni moficiar la instalación. Únicamente se podrá modificar el archivo db.json para reflejar los cambios a la base de datos.

