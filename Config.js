/**
 * Objeto global de configuración para el proceso ETL.
 */
const CONFIG = {
  SOURCE_SPREADSHEET_ID: '1c4mihOyj9jj_MCNM8sIgjqj3Ba312BMjr2sDGARYVls',
  DESTINATION_SPREADSHEET_ID: '1lCHBE0olNLu0FZH8cFxgnORMSSXZ3E1GbDlGryvR3So',
  SOURCE_SHEET_NAME: 'DatosCrudos',
  DESTINATION_SHEET_NAME: 'DatosProcesados'
};

/**
 * Mapeo de columnas para la transformación de datos.
 * Define la correspondencia entre la hoja de origen y destino, y el tipo de dato esperado.
 */
const COLUMN_MAPPING = [
  { source: 'cod_provincia', destination: 'Codigo_Provincia', type: 'string' },
  { source: 'departamento', destination: 'Departamento', type: 'string' },
  { source: 'sector', destination: 'Sector_Educativo', type: 'string' },
  { source: 'ap02_Varón', destination: 'Cantidad_Varones', type: 'number' },
  { source: 'ap02_Mujer', destination: 'Cantidad_Mujeres', type: 'number' },
  { source: 'es_rural', destination: 'Es_Rural', type: 'boolean' },
  { source: 'fecha_registro', destination: 'Fecha_Registro', type: 'date' }
];

/**
 * Reglas de filtrado avanzado (Filtros Múltiples).
 * Solo se conservarán las filas donde el valor de la 'column' esté incluido en 'allowedValues'.
 */
const FILTER_RULES = [
  { column: 'departamento', allowedValues: ['CAPITAL', 'SAN MARTIN', 'GODOY CRUZ'] },
  { column: 'sector', allowedValues: ['Público'] },
  { column: 'ambito', allowedValues: ['Urbano'] }
];
