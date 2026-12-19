Se debe hacer un proyecto basado en lo que hemos visto en clase. Cada alumno debe presentar el mantenimiento de una entidad diferente. Además, el proyecto tendrá que cumplir con los apartados siguientes.

## Sobre el objeto. (0,5 puntos)

Deberá tener campos de tipo numérico y carácter así como un campo id. Podéis luego utilizar los tipos de input que queráis en los formularios pero debéis tener en cuenta que será necesario que hagáis validaciones utilizando JavaScript. Por poner un ejemplo de una entidad:

- Libro
- id
- Título: cadena de caracteres
- Editorial: cadena de caracteres. Además, podéis tener una entidad editorial que podéis utilizar para cargar, por ejemplo, un select desde la base de datos de modo que la editorial no sea necesario escribirla.
- Año de publicación
- Nº de edición
- Autor: Podéis tener también una tabla de autores.
- web: Dirección web.

Como véis no es necesario que tenga muchos campos para cumplir el requisito.

## Menú de aplicación/Opciones a implementar. (5 puntos)

El menú de aplicación permitirá acceder a las diferentes pantallas de la aplicación. Podéis utilizar el componente de bootstrap que prefiráis. Tendrá que dar acceso a las siguientes opciones:

**Gestión de objetos (3 puntos).** Implementación del CRUD que permitirá llevar a cabo las acciones de creación, modificación, borrado y listado. Esta pantalla deberá tener las siguientes características:

- Consulta **(1,5 puntos)**
  - Mostrará todos los objetos sin filtro de ningún tipo.
  - Permitirá ordenar de forma ascendente (omisión) o descendente los resultados utilizando para ello alguno de los campos. No será necesario que se pueda escoger el campo, pero sí que se pueda escoger orden ascendente o descendente. Por ejemplo, si hablamos de libros podríamos hacerlo para el título.
  - Los resultados estarán paginados.
- Dispondrá de un botón para crear objetos. Se utilizará un cuadro de diálogo para crear los objetos. **(2 puntos)**
- Mostrará botones para acceder a las acciones:
  - **Modificación:** mostrará un cuadro de diálogo para modificar el objeto. **(1 punto).**
  - **Borrado:** pedirá confirmación y **refrescará los resultados recargando la misma página de datos**. **(0,5 punto)**

## Listados. (2 puntos (1 por listado))

Tendrá que haber acceso a al menos dos pantallas adicionales que permitirán ordenar o clasificar los objetos de acuerdo a diferentes criterios. Por ejemplo:

- Clasificación alfabética con botones para cada letra del alfabeto.
- Ordenación por un campo determinado que se puede seleccionar con un select.
- Búsqueda por un campo determinado en un campo de tipo select.
- Búsqueda de texto completo.

Se valorarán positivamente las opciones originales.

## Cerrar sesión (0,5 puntos)

Esta acción cerrará la sesión y redirigirá a la página principal.

## Crear algún componente visual (1,5 puntos)

Por ejemplo un select que cargue los datos desde el servidor, un campo numérico con botones que permitan incrementar y decrementar, etc. El componente debe ser reutilizable de modo que tendrá que ser posible insertarlo en la página.

## Otros aspectos que se valorarán (0,5 puntos)

- Código ordenado y bien documentado.
- Respetar las convenciones dadas en clase.

## Defensa del trabajo

Para la superación de la tarea **será necesario haber superado una defensa individual** que se hará con el profesor. Consistirá en contestar a una serie de preguntas con el código y la aplicación delante. Si se considera necesario se podría pedir que se hiciera alguna pequeña modificación a la aplicación tanto a algún alumno como al grupo completo.
