// Public black-box checks. Fresh profile, no saved rewards, no teleport.
import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const offline = new URL('../docs/index.html', import.meta.url)
const target = process.argv[2] || 'offline'
const url = {
  offline,
  live: new URL('https://barros-frontier-ground.netlify.app/'),
  pages: new URL('https://apotheosys1982.github.io/frontier-ground/')
}[target]
assert.ok(url instanceof URL, 'Choose offline, live or pages')
url.searchParams.set('light', 'daylight')
const hash = data => createHash('sha256').update(data).digest('hex')
const digest = hash(readFileSync(offline))
const browser = await chromium.launch({channel:'chrome',args:['--disable-software-rasterizer']})
try {
  const p = await browser.newPage({viewport:{width:1100,height:690},offline:target==='offline'})
  const errors = []
  p.on('pageerror', e => errors.push(e.message))
  const bag = () => p.evaluate(() => worldShell.recreation.bag.snapshot())
  async function walk(axis, threshold) {
    await p.keyboard.down('w')
    try {
      await p.waitForFunction(([i,t]) => worldShell.motion.snapshot().player.position[i] >= t, [axis,threshold], {timeout:18000})
    } finally { await p.keyboard.up('w') }
    await p.waitForTimeout(480)
  }
  async function turn(direction) {
    const x = direction>0 ? 170 : 910
    await p.mouse.move(x,319)
    await p.mouse.down()
    await p.mouse.move(x+628.32*direction,319,{steps:18})
    await p.mouse.up()
    await p.waitForTimeout(440)
  }
  async function visit() {
    await p.click('#start-game')
    await p.waitForTimeout(1100)
    await p.evaluate(() => worldShell.motion.setMode('first'))
    await p.waitForTimeout(450)
    await turn(1)
    await walk(0,12.58)
    await turn(1)
    await walk(2,29.66)
    await turn(-1)
    await walk(0,18.65)
    assert.equal((await bag()).inside,true)
    await p.keyboard.press('e')
    await p.waitForSelector('[data-item=vase]',{state:'visible'})
    assert.equal(await p.isDisabled('[data-item=lantern]'),true)
  }
  const response = await p.goto(url.href,{waitUntil:'domcontentloaded'})
  if(target!=='offline'){
    assert.ok(response.ok())
    const payload = await response.body()
    if(target==='live') assert.ok(payload.includes('"sha": "'+digest+'"'))
    else assert.equal(hash(payload),digest)
  }
  await visit()
  await p.click('[data-item=vase]')
  await p.click('[data-pad=Window]')
  await p.click('[data-bag=place]')
  assert.deepEqual((await bag()).placed,[['vase','Window']])
  await p.reload({waitUntil:'domcontentloaded'})
  await p.waitForSelector('#start-game:enabled')
  const saved = await bag()
  assert.ok(saved.persistent)
  assert.deepEqual(saved.placed,[['vase','Window']])
  assert.equal(saved.items.filter(item=>item[0]==='owned/vase').length,1)
  await visit()
  await p.click('[data-item=vase]')
  await p.click('[data-pad=Bedside]')
  await p.click('[data-bag=place]')
  assert.deepEqual((await bag()).placed,[['vase','Bedside']])
  await p.click('[data-bag=take]')
  assert.deepEqual((await bag()).placed,[])
  assert.deepEqual(errors,[])
  console.log('PASS', target, browser.version(), digest, 'walk, locked reward, vase, reload, move, remove')
} finally { await browser.close() }
