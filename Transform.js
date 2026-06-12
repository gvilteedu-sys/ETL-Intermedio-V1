/**
 * Convierte un valor al tipo de dato especificado.
 * 
 * @param {any} value Valor a convertir.
 * @param {string} type Tipo de dato esperado ('string', 'number', 'boolean', 'date').
 * @returns {any} Valor convertido.
 */
function convertType(value, type) {
  if (value === null || value === undefined || value === '') {
    return null; // Mantener null para celdas vacías
  }

  switch (type.toLowerCase()) {
    case 'number':
      const num = Number(value);
      return isNaN(num) ? null : num;
    case 'string':
      return String(value);
    case 'boolean':
      if (typeof value === 'boolean') return value;
      if (typeof value === 'string') {
        const lower = value.toLowerCase().trim();
        return lower === 'true' || lower === '1' || lower === 'si' || lower === 'sí' || lower === 'yes' || lower === 'y' || lower === 'v';
      }
      return Boolean(value);
    case 'date':
      const date = new Date(value);
      return isNaN(date.getTime()) ? null : date;
    default:
      return value;
  }
}

/**
 * Transforma los datos crudos según el mapeo de columnas, reglas de filtrado y conversiones de tipos.
 * 
 * @param {Array<Array<any>>} rawData Arreglo 2D con los datos crudos extraídos.
 * @returns {Array<Array<any>>} Arreglo 2D con los datos transformados.
 */
function transformData(rawData) {
  if (!rawData || rawData.length === 0) {
    return [];
  }

  // 1. Separar los encabezados de los datos
  const sourceHeaders = rawData[0];
  const data = rawData.slice(1);

  // 2. Identificar los índices de las columnas de origen basándose en los encabezados
  const validMappingIndices = COLUMN_MAPPING.reduce((acc, mapping) => {
    const index = sourceHeaders.indexOf(mapping.source);
    if (index !== -1) {
      acc.push({ ...mapping, index });
    }
    return acc;
  }, []);

  // Identificar los índices para las reglas de filtrado
  const filterRulesWithIndices = FILTER_RULES.reduce((acc, rule) => {
    const index = sourceHeaders.indexOf(rule.column);
    if (index !== -1) {
      acc.push({ ...rule, index });
    }
    return acc;
  }, []);

  // 3. Filtrar las filas
  const filteredData = data.filter(row => {
    // Descartar filas completamente vacías
    const isEmpty = row.every(cell => cell === "" || cell === null || cell === undefined);
    if (isEmpty) return false;

    // Filtrado Avanzado: Evaluar contra FILTER_RULES
    const passesAllFilters = filterRulesWithIndices.every(rule => {
      const cellValue = row[rule.index];
      // Verificamos si el valor de la celda coincide con alguno de los valores permitidos
      return rule.allowedValues.includes(cellValue);
    });

    return passesAllFilters;
  });

  // 4. Mapeo y Conversión
  const transformedData = filteredData.map(row => {
    // Solo incluir las columnas definidas en COLUMN_MAPPING y aplicar conversión
    const newRow = validMappingIndices.map(mapping => {
      const value = row[mapping.index];
      return convertType(value, mapping.type);
    });

    // Columna extra automática: Fecha_Procesamiento
    newRow.push(new Date());

    return newRow;
  });

  // Crear la nueva fila de encabezados
  const destinationHeaders = validMappingIndices.map(mapping => mapping.destination);
  destinationHeaders.push('Fecha_Procesamiento');

  // Devolver un arreglo 2D con los nuevos encabezados seguidos de los datos
  return [destinationHeaders, ...transformedData];
}
