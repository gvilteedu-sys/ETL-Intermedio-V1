/**
 * Carga los datos transformados en la hoja de cálculo de destino.
 * Borra los datos existentes antes de insertar los nuevos.
 * 
 * @param {Array<Array<any>>} transformedData Arreglo 2D con los datos transformados.
 */
function loadData(transformedData) {
  if (!transformedData || transformedData.length === 0) {
    console.warn("No hay datos para cargar.");
    return;
  }

  const destinationSpreadsheet = SpreadsheetApp.openById(CONFIG.DESTINATION_SPREADSHEET_ID);
  const destinationSheet = destinationSpreadsheet.getSheetByName(CONFIG.DESTINATION_SHEET_NAME);

  if (!destinationSheet) {
    throw new Error(`No se encontró la hoja '${CONFIG.DESTINATION_SHEET_NAME}' en el archivo de destino.`);
  }

  // Borrar los datos existentes en la hoja de destino para evitar duplicados
  destinationSheet.clearContents();

  // Calcular el rango necesario para insertar los datos
  const numRows = transformedData.length;
  const numCols = transformedData[0].length;
  
  // Insertar los nuevos datos transformados utilizando setValues
  destinationSheet.getRange(1, 1, numRows, numCols).setValues(transformedData);
}
