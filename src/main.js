import { clock } from './clock.js'
import { lane } from './lane.js'

const splits = [38, 79, 119, 161]
performance.mark('row:start')
document.querySelector('#race').textContent = `${lane(3)} · ${clock(splits.at(-1))}`
document.querySelector('button').onclick = async () => {
  const { show } = await import('./detail.js')
  show(document.querySelector('ol'), splits)
}
