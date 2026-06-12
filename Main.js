/**
 * Función principal que orquesta el proceso ETL completo.
 * Ejecuta de forma secuencial la extracción, transformación y carga.
 */
function runETLProcess() {
  console.log("Iniciando proceso ETL...");
  
  try {
    // 1. Extracción (Extract)
    console.log("Extrayendo datos de origen...");
    const rawData = extractData();
    console.log(`Se extrajeron ${rawData.length} filas (incluyendo encabezados).`);

    // 2. Transformación (Transform)
    console.log("Transformando datos...");
    const transformedData = transformData(rawData);
    
    // -1 para no contar el encabezado
    const procesadas = transformedData.length > 0 ? transformedData.length - 1 : 0;
    console.log(`Se transformaron los datos con éxito. Filas listas para cargar: ${procesadas}`);

    // 3. Carga (Load)
    console.log("Cargando datos en el destino...");
    loadData(transformedData);
    
    console.log(`Proceso ETL completado con éxito. Se procesaron y cargaron ${procesadas} filas.`);
  } catch (error) {
    // Manejo de errores
    console.error("Error durante el proceso ETL: ", error.message);
    if (error.stack) {
      console.error("Detalles del error: ", error.stack);
    }
  }
}
