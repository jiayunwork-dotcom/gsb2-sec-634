import { readFileSync, readdirSync } from 'node:fs'

const points = new Map()
for (const file of readdirSync('dist', { recursive: true }).filter(name => name.endsWith('.js'))) {
  const code = readFileSync(`dist/${file}`, 'utf8')
  for (const mark of code.matchAll(/['"`]row:(\w+)['"`]/g)) {
    const prefix = code.slice(0, mark.index).split('\n')
    points.set(mark[1], { file, line: prefix.length, column: prefix.at(-1).length })
  }
}
const replay = JSON.parse(readFileSync(process.argv[2] ?? 'replay.json', 'utf8'))
const events = replay.map(([name, start, end]) => {
  if (!points.has(name)) throw new Error(`未找到计时点：${name}`)
  return { start, end, ...points.get(name) }
})
console.log(JSON.stringify(events))
