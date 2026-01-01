export function lane(number) {
  performance.mark('row:lane')
  return `第 ${number} 道`
}
