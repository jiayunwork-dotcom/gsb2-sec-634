export function pace(seconds) {
  performance.mark('row:pace')
  return `${(250 / seconds).toFixed(2)} 米/秒`
}
