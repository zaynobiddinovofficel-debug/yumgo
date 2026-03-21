export const formatCurrency = (value) => {
  if (typeof value !== 'number') return value
  return `${value.toLocaleString('uz-UZ')} so'm`
}
