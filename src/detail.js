import { pace } from './pace.js'

export function show(list, splits) {
  performance.mark('row:detail')
  list.replaceChildren(...splits.map((elapsed, index) => {
    const item = document.createElement('li')
    item.textContent = `${(index + 1) * 250} 米 · ${pace(elapsed - (splits[index - 1] ?? 0))}`
    return item
  }))
}
