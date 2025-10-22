export function arrayToCsv(data) {
  if (!data || !Array.isArray(data) || data.length === 0) return '';
  const keys = Object.keys(data[0]);
  const rows = [
    keys.join(','),
    ...data.map(row => keys.map(k => `"${(row[k] ?? '').toString().replace(/"/g, '""')}"`).join(','))
  ];
  return rows.join('\n');
}

export function downloadCsv(data, fileName = 'report.csv') {
  const csv = arrayToCsv(data);
  const blob = new Blob([csv], { type: 'text/csv' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  link.click();
  URL.revokeObjectURL(link.href);
}
