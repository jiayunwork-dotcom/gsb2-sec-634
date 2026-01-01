export function clock(seconds) {
  performance.mark('row:clock')
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`
}
