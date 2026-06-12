# 📊 ETL-Intermedio-V1

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Google Apps Script](https://img.shields.io/badge/Google%20Apps%20Script-V8-green.svg)

Un script automatizado y eficiente de **Google Apps Script** diseñado para ejecutar un proceso **ETL (Extract, Transform, Load)** completo. Este proyecto permite extraer datos crudos desde una hoja de cálculo (Google Sheets), filtrarlos según reglas de negocio complejas, aplicar conversiones de tipos y volcarlos limpios en una hoja destino. Ideal para flujos de trabajo de Ciencia de Datos y analítica.

![Screenshot Placeholder](ruta/a/la/imagen.png)

---

## 📑 Tabla de Contenidos
1. [Características Principales](#-características-principales)
2. [Tecnologías Utilizadas](#-tecnologías-utilizadas)
3. [Requisitos Previos](#-requisitos-previos)
4. [Guía de Instalación](#-guía-de-instalación)
5. [Ejecución y Uso](#-ejecución-y-uso)
6. [Estructura del Proyecto](#-estructura-del-proyecto)
7. [Contribución y Licencia](#-contribución-y-licencia)

---

## ✨ Características Principales
* **🔄 Extracción Automatizada:** Obtiene conjuntos de datos 2D directamente desde la nube usando las APIs de Google Sheets.
* **🛡️ Transformación y Limpieza:** Aplica filtros estrictos (ej. departamentos específicos, sector público) y descarta registros nulos o vacíos.
* **🔀 Mapeo Inteligente de Columnas:** Extrae únicamente las columnas de interés y las renombra a un formato estandarizado para la base de datos destino.
* **⚙️ Tipado Fuerte Simulado:** Convierte de forma robusta los datos crudos a tipos específicos (`string`, `number`, `boolean`, `date`), parseando múltiples expresiones para booleanos (ej. 'si', 'yes', '1').
* **⏱️ Auditoría de Datos:** Genera automáticamente una columna de `Fecha_Procesamiento` para cada registro procesado.
* **🧹 Carga Destructiva:** Garantiza la integridad del almacenamiento limpiando el destino antes de la escritura masiva para evitar duplicidad.

---

## 💻 Tecnologías Utilizadas

| Tecnología / Herramienta | Uso Principal |
| ------------------------ | ------------- |
| **JavaScript (ES6+)** | Lenguaje core para el desarrollo de toda la lógica. |
| **Google Apps Script (V8)** | Entorno de ejecución server-side en la nube. |
| **Google Sheets API** | Origen y almacenamiento final de los datos. |
| **Clasp (`@google/clasp`)** | CLI oficial de Google para sincronizar y desarrollar en local. |

---

## 📋 Requisitos Previos
Antes de comenzar, asegúrate de tener instalados los siguientes componentes:

* **Node.js** (v14.0.0 o superior) y **npm**
  ```bash
  node -v
  npm -v
  ```
* **Clasp** instalado globalmente:
  ```bash
  npm install -g @google/clasp
  ```
* Una cuenta de Google válida y activa.
* Activar la API de Google Apps Script en [Google Apps Script Settings](https://script.google.com/home/usersettings).

---

## 🚀 Guía de Instalación

Sigue estos pasos para levantar el proyecto en tu entorno local:

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   ```

2. **Navegar al directorio del proyecto**
   ```bash
   cd ETL-Intermedio-V1
   ```

3. **Iniciar sesión en Clasp** (requiere autenticación con tu cuenta de Google)
   ```bash
   clasp login
   ```

4. **Vincular o Clonar el Script** (opcional, si ya tienes un Script ID)
   Asegúrate de que el `.clasp.json` apunte a tu proyecto correcto.
   ```bash
   clasp clone "tu_script_id_aqui"
   ```

---

## 🎮 Ejecución y Uso

Al tratarse de un script de Google, su ejecución principal ocurre en la nube. 

### Entorno de Desarrollo (Local a Nube)
Para compilar y enviar los cambios locales a la nube de Google Apps Script:
```bash
clasp push
```

### Guía de Uso (Ejecutar el ETL)
1. Abre tu proyecto en el editor online de Google Apps Script:
   ```bash
   clasp open
   ```
2. Selecciona la función `runETLProcess` desde el menú desplegable en la parte superior.
3. Haz clic en **"Ejecutar"** o **"Run"**.
4. ¡Listo! Revisa la consola de depuración para ver los logs del proceso y verifica tu hoja destino (`DatosProcesados`).

---

## 📁 Estructura del Proyecto

```text
ETL-Intermedio-V1/
├── .clasp.json          # Configuración de Clasp para el proyecto
├── appsscript.json      # Manifiesto de GAS (zonas horarias, dependencias, runtime)
├── Config.js            # Variables globales, mapeos y reglas de negocio
├── Extract.js           # Lógica de extracción de datos (conexión a Google Sheets)
├── Transform.js         # Motor de limpieza, filtrado y transformación
├── Load.js              # Lógica de escritura y limpieza en destino
└── Main.js              # Archivo orquestador que ejecuta el flujo (runETLProcess)
```

---

## 🤝 Contribución y Licencia

### Contribución
¡Las contribuciones son siempre bienvenidas! Si tienes ideas para mejorar la extracción, optimizar los bucles de transformación o agregar nuevas funcionalidades:
1. Haz un Fork del proyecto.
2. Crea una nueva rama para tu feature (`git checkout -b feature/NuevaIdea`).
3. Haz commit de tus cambios (`git commit -m 'Añadir nueva feature'`).
4. Haz push a la rama (`git push origin feature/NuevaIdea`).
5. Abre un Pull Request.

### Licencia
Distribuido bajo la Licencia MIT. Consulta el archivo `LICENSE` (o asume los términos MIT estándar) para más detalles.
