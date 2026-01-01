import { readFileSync } from 'node:fs'
import { dirname, relative, resolve } from 'node:path'
import { TraceMap, originalPositionFor } from '@jridgewell/trace-mapping'

const events = JSON.parse(readFileSync(process.argv[2], 'utf8'))
const totals = new Map()
for (const { file, line, column, start, end } of events) {
  const script = resolve('dist', file)
  const map = new TraceMap(readFileSync(`${script}.map`, 'utf8'))
  const point = originalPositionFor(map, { line, column })
  if (!point.source) throw new Error(`没有定位到源文件：${file}:${line}:${column}`)
  const source = relative('.', resolve(dirname(script), point.source))
  totals.set(source, (totals.get(source) ?? 0) + end - start)
}
console.log(JSON.stringify(Object.fromEntries(totals)))
