# Convenciones
Nombres descriptivos en español, const/let, funciones pequeñas, sangría de cuatro espacios. Eventos desde JavaScript, jQuery para DOM, módulos import/export y Fetch con then/catch según ejemplos de clase. No duplicar llamadas HTTP. Comprobar `response.ok` antes de tratar la respuesta como correcta; distinguir errores de red y de servidor.

Comentarios por bloques:
```js
//-------------------------------------------
// Cargar los movimientos desde la API
//-------------------------------------------
```
Explicar las líneas difíciles, no comentar cada línea. No usar HTML generado con texto de usuario sin escapar. Usar `.text()` para mostrar datos. Validar antes de enviar, desactivar envíos repetidos durante la petición y mostrar estados de carga/vacío/error. No introducir clases o gestores genéricos si una función sencilla basta.
