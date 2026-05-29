/**
 * Utility to export datasets into standard CSV format files
 * 
 * @param {string} filename - Desired output filename (without extension)
 * @param {Array<Object>} data - Array containing table rows
 * @param {Object} headersMap - Key-value pair mapping object keys to column header strings
 */
export const exportToCSV = (filename, data, headersMap) => {
  if (!Array.isArray(data) || data.length === 0) {
    console.warn('CSV Export: Dataset is empty');
    return false;
  }

  const keys = Object.keys(headersMap);
  const headerRow = keys.map(k => `"${headersMap[k].replace(/"/g, '""')}"`).join(',');

  const bodyRows = data.map(item => {
    return keys.map(key => {
      let val = item[key];
      
      // Handle null/undefined values safely
      if (val === null || val === undefined) {
        val = '';
      } else if (typeof val === 'object') {
        val = JSON.stringify(val);
      } else {
        val = String(val);
      }
      
      // Escape inner quotes and surround with outer quotes to prevent CSV parsing injection errors
      const escaped = val.replace(/"/g, '""');
      return `"${escaped}"`;
    }).join(',');
  });

  const csvContent = [headerRow, ...bodyRows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  
  // Create virtual URL reference and click trigger
  const link = document.createElement('a');
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return true;
  }
  return false;
};
