/**
 * Extrae los datos crudos de la hoja de cálculo de origen.
 * 
 * @returns {Array<Array<any>>} Arreglo 2D con los datos crudos incluyendo encabezados.
 */
function extractData() {
  const sourceSpreadsheet = SpreadsheetApp.openById(CONFIG.SOURCE_SPREADSHEET_ID);
  const sourceSheet = sourceSpreadsheet.getSheetByName(CONFIG.SOURCE_SHEET_NAME);
  
  if (!sourceSheet) {
    throw new Error(`No se encontró la hoja '${CONFIG.SOURCE_SHEET_NAME}' en el archivo de origen.`);
  }
  
  const rawData = sourceSheet.getDataRange().getValues();
  return rawData;
}
