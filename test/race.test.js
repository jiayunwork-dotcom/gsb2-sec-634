import test from 'node:test'
import assert from 'node:assert/strict'
import { clock } from '../src/clock.js'
import { lane } from '../src/lane.js'
import { pace } from '../src/pace.js'
import { show } from '../src/detail.js'

test('回放的分秒和道次', () => {
  assert.equal(clock(61), '1:01')
  assert.equal(clock(161), '2:41')
  assert.equal(lane(3), '第 3 道')
})

test('分段速度', () => {
  assert.equal(pace(40), '6.25 米/秒')
  assert.equal(typeof show, 'function')
})
