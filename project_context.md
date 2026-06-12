# Contexto del Proyecto

## 1. Resumen del Proyecto
El proyecto implementa un script de Google Apps Script diseñado para ejecutar un proceso ETL (Extract, Transform, Load) sencillo y automatizado. Su objetivo principal es extraer datos crudos desde una hoja de cálculo de Google Sheets de origen, aplicar reglas de limpieza y transformación, y cargar el resultado en una hoja de destino, manteniendo así un conjunto de datos procesado y actualizado.

## 2. Stack Tecnológico
* **Lenguaje:** JavaScript (ES6+).
* **Entorno de Ejecución:** Google Apps Script (Runtime V8).
* **Base de Datos / Almacenamiento:** Google Sheets (actúa tanto como fuente de datos como destino).
* **Herramientas de Desarrollo:** Clasp (Command Line Apps Script Projects) para sincronizar el código local con la nube.

## 3. Arquitectura del Sistema
El sistema sigue un **Patrón Arquitectónico ETL** clásico, dividido en módulos secuenciales, orquestados por un archivo principal:
* **Extract:** El módulo de extracción lee la hoja "DatosCrudos" desde un Spreadsheet de Google específico, obteniendo los valores en bruto como un arreglo 2D.
* **Transform:** El motor de transformación limpia las filas vacías, filtra la información según reglas de negocio, renombra/mapea columnas, formatea los tipos de datos y añade una estampa de tiempo.
* **Load:** El módulo de carga limpia la hoja de destino ("DatosProcesados") para evitar duplicidad, y escribe los datos transformados en masa.
* **Flujo de Datos:** Orquestado por `runETLProcess()` en `Main.js`, el flujo es sincrónico y maneja los errores mediante bloques `try/catch`, reportando el estado a la consola.

## 4. Lógica de Negocio y Reglas Clave
1. **Filtrado Múltiple Estricto:** Solo se procesan y conservan los registros que cumplan simultáneamente con: departamento (`CAPITAL`, `SAN MARTIN` o `GODOY CRUZ`), sector (`Público`) y ámbito (`Urbano`). Además, se descartan las filas completamente vacías.
2. **Mapeo y Reducción de Columnas:** En lugar de volcar toda la tabla de origen, se extraen únicamente ciertas columnas de interés (ej. `cod_provincia`, `ap02_Varón`) y se renombran a formatos más descriptivos para la base de datos de destino (`Codigo_Provincia`, `Cantidad_Varones`).
3. **Conversión Estricta de Tipos de Datos:** El proceso asegura la integridad de los datos transformando valores hacia tipos específicos (`string`, `number`, `boolean`, `date`). Como regla especial, maneja múltiples representaciones textuales para los booleanos (ej. 'si', 'yes', '1', 'v' se interpretan como `true`).
4. **Carga Destructiva (Sobrescritura):** En la fase de carga, los datos existentes en la hoja de destino son eliminados por completo (`clearContents()`) antes de insertar el nuevo lote. Esto indica que se trata de un volcado completo (Full Load) y no una carga incremental.
5. **Auditoría de Procesamiento:** Cada fila procesada recibe automáticamente una columna adicional calculada en tiempo de ejecución: `Fecha_Procesamiento`, para tener trazabilidad de la última actualización del registro.

## 5. Estructura del Repositorio
* **`appsscript.json`**: Archivo de manifiesto de Google Apps Script. Configura la zona horaria y establece el uso del motor V8.
* **`.clasp.json`**: Configuración local de Clasp. Vincula el directorio con el `scriptId` en la nube.
* **`Config.js`**: Archivo central de configuración. Almacena las variables globales de entorno como IDs de hojas (`SOURCE_SPREADSHEET_ID`, etc.), el mapeo de columnas (`COLUMN_MAPPING`) y las reglas de filtrado (`FILTER_RULES`).
* **`Main.js`**: El punto de entrada y orquestador principal de la aplicación. Contiene la función `runETLProcess()` que ejecuta el flujo.
* **`Extract.js`**: Se encarga de la comunicación con Google Sheets para extraer la matriz de datos de la hoja origen.
* **`Transform.js`**: Contiene la lógica de negocio pesada. Implementa el filtrado de filas, la conversión de tipos (`convertType`) y el formateo de los datos.
* **`Load.js`**: Toma los datos procesados e inserta la nueva matriz en la hoja destino tras limpiarla.

## 6. Instrucciones Obligatorias para la IA
Siempre muéstrame el código actualizado y completo, indicándome los cambios realizados y/o modificados respecto a la versión anterior.
