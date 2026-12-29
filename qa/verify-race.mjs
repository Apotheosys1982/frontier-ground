// Test-only controller. This file is never shipped in the game or Netlify loader.
import { chromium } from 'playwright-core'
import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'

const offline = new URL('../docs/index.html', import.meta.url)
const target = process.argv[2] || 'offline'
const url = {
  offline,
  live: new URL('https://barros-frontier-ground.netlify.app/'),
  pages: new URL('https://apotheosys1982.github.io/frontier-ground/'),
}[target]
assert.ok(url instanceof URL, 'Choose offline, live or pages')
url.searchParams.set('light', 'daylight')
const digest = createHash('sha256').update(readFileSync(offline)).digest('hex')
assert.equal(
  digest,
  '304f3072963c6261ffcab99f89912a51daa87b174d950a6515c0f8aaac9d7fb3',
)

// Reference buoy coordinates, independent of the simulation at run time.
const gates = [
  [13, 52.8],
  [21.0, 53.13],
  [27.4, 57.64],
  [28.84, 65.12],
  [24.2, 72.38],
  [18.76, 72.16],
  [13, 67.76],
  [7.24, 72.16],
  [1.8, 72.38],
  [-2.84, 65.12],
  [-1.4, 57.64],
  [5.0, 53.13],
]
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a))
async function driveKeys(page, log = [], limit = 85000) {
  const end = Date.now() + limit,
    held = new Set()
  async function key(k, on) {
    if (held.has(k) === on) return
    if (on) {
      await page.keyboard.down(k)
      held.add(k)
    } else {
      await page.keyboard.up(k)
      held.delete(k)
    }
  }
  let prev = '',
    lastBoost = -10
  try {
    while (Date.now() < end) {
      const s = await page.evaluate(() =>
        window.worldShell.recreation.harbor.snapshot(),
      )
      if (s.phase === 'result') return log
      if (!['countdown', 'running'].includes(s.phase)) throw Error(s.phase)
      const o = s.boats[0],
        i = (o.passed + 1) % gates.length
      const [x, z] = gates[i]
      const error = wrap(Math.atan2(z - o.z, x - o.x) - o.yaw)
      const aim = error - 0.13 * o.turn
      const braking =
        (Math.abs(error) > 0.58 && o.speed > 5.55) || o.speed > 9.5
      await key('w', !braking)
      await key('s', braking)
      await key('a', aim < -0.14)
      await key('d', aim > 0.14)
      let boost = false
      if (
        i === 1 &&
        s.phase === 'running' &&
        o.charge === 1 &&
        s.time - lastBoost > 2 &&
        Math.abs(error) < 0.22
      ) {
        await page.keyboard.press('Space')
        lastBoost = s.time
        boost = true
      }
      if (prev !== [...held].join('') || boost) {
        prev = [...held].join('')
        log.push([s.time, o.passed, prev, boost])
      }
      if (o.miss || o.wait > 5)
        throw Error('QA driver missed gate ' + i + ' ' + JSON.stringify(o))
      await page.waitForTimeout(64)
    }
    throw Error('Timed out')
  } finally {
    for (const k of held) await page.keyboard.up(k).catch(() => {})
  }
}

async function desktop(p) {
  const wait = (n) => p.waitForTimeout(n),
    click = (k) => p.click('[data-h=' + k + ']'),
    key = p.keyboard
  const read = () => p.evaluate(() => worldShell.recreation.harbor.snapshot())
  const data = { keys: [] }

  await p.waitForSelector('#start-game:enabled')
  // In a disposable browser only, seed an earlier assisted best.
  await p.evaluate(() =>
    localStorage.setItem(
      'frontier.progress.v1',
      JSON.stringify({
        version: 1,
        tokens: 50,
        items: { 'Harbor lantern': true },
        records: { 'harbor/0': 33.69 },
        paid: ['old'],
      }),
    ),
  )
  await p.reload()
  await p.click('#start-game')
  await p.click('#outings-open')
  await p.click('[data-trip="lake"]')
  await wait(900)
  await key.down('w')
  await p.waitForFunction(
    () => worldShell.motion.snapshot().player.position[2] > 45.6,
  )
  await key.up('w')
  await wait(550)
  await p.click('#rec-use')
  assert.match(await p.innerText('#harbor'), /No manual time/)
  await click('start')
  await key.down('w')
  await key.press('h')
  await p.waitForFunction(
    () => worldShell.recreation.harbor.snapshot().time > 6,
  )
  data.straight = await read()
  await key.up('w')
  const o = data.straight.boats[0]
  assert.equal(o.yaw, 0)
  assert.ok(o.off && o.passed === 1 && !o.finish)
  assert.equal(data.straight.save.tokens, 50)
  console.log('PASS throttle alone ran off course after one gate')
  await key.press('Escape')
  await click('retry')
  await driveKeys(p, data.keys)
  data.finished = await read()
  assert.equal(data.finished.boats[0].passed, 36)
  assert.ok(data.finished.boats[0].boosts > 0)
  assert.ok(
    data.keys.some((k) => k[2].includes('a')) &&
      data.keys.some((k) => k[2].includes('d')),
  )
  console.log('PASS steering, boost and finish', data.finished.boats[0].finish)
  await click('place')
  await click('place')
  await click('exit')
  await wait(450)
  assert.equal((await read()).phase, 'explore')
  await p.reload()
  await p.waitForSelector('#start-game:enabled')
  data.reload = await read()
  assert.equal(data.reload.save.tokens, 100)
  assert.equal(data.reload.save.records['harbor/0'], 33.69)
  assert.equal(
    data.reload.save.records['harbor/manual-s-bend-v1/0'],
    data.finished.boats[0].finish,
  )
  assert.equal(
    await p.evaluate(
      () =>
        worldShell.recreation.hf
          .snapshot()
          .items.filter((i) => i.id === 'harbor-prize').length,
    ),
    1,
  )
}

async function mobile(p) {
  const tap = (selector) => p.tap(selector)
  const c = await p.context().newCDPSession(p),
    wait = (n) => p.waitForTimeout(n)
  const touch = (type, x, y) =>
    c.send('Input.dispatchTouchEvent', {
      type,
      touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }],
    })
  const release = () => touch('touchEnd')
  const button = async (k) => {
    const { x, y, width, height } = await p
      .locator('[data-h=' + k + ']')
      .boundingBox()
    await touch('touchStart', x + width / 2, y + height / 2)
  }
  const read = () => p.evaluate(() => worldShell.recreation.harbor.snapshot())
  const pos = () =>
    p.evaluate(() => {
      const { coat, avatar, mode, player } = worldShell.motion.snapshot()
      return [coat, avatar, mode, player.position]
    })
  await tap('[data-coat=classic]')
  await tap('#start-game')
  await wait(800)
  await tap('#outings-open')
  await tap('[data-trip=lake]')
  await wait(1150)
  await touch('touchStart', 152, 240)
  await touch('touchMove', 152, 155)
  await p.waitForFunction(
    () => worldShell.motion.snapshot().player.position[2] > 45,
  )
  await release()
  await wait(460)
  const origin = await pos()
  assert.equal(origin[0], 'classic')
  await tap('#rec-use')
  await tap('[data-h=exit]')
  await wait(270)
  assert.deepEqual(await pos(), origin)
  await tap('#rec-use')
  assert.equal(await p.locator('#harbor input,[data-h=help]').count(), 0)
  await tap('[data-h=start]')
  await button('gas')
  await p.waitForFunction(
    () => worldShell.recreation.harbor.snapshot().boats[0].speed > 3,
  )
  await release()
  const start = await read()
  assert.equal(start.boats[0].yaw, 0)
  await button('right')
  await wait(520)
  await release()
  const turn = await read()
  assert.ok(turn.boats[0].yaw > 0.16)
  await button('stop')
  await wait(540)
  await release()
  assert.ok((await read()).boats[0].speed < turn.boats[0].speed)
  await tap('[data-h=boost]')
  await wait(330)
  const boost = await read()
  assert.equal(boost.boats[0].boosts, 1)
  assert.ok(boost.boats[0].burst > 0)
  await tap('[data-h=reset]')
  assert.ok((await read()).boats[0].delay > 0)
  await tap('[data-h=pause]')
  const t = (await read()).time
  await wait(450)
  assert.equal((await read()).time, t)
  await tap('[data-h=resume]')
  await wait(400)
  assert.ok((await read()).time > t)
  await tap('[data-h=pause]')
  await tap('[data-h=retry]')
  assert.equal((await read()).time, 0)
  await tap('[data-h=pause]')
  await tap('[data-h=exit]')
  await wait(320)
  assert.deepEqual(await pos(), origin)
  assert.equal((await read()).save.tokens, 0)
}

const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--disable-software-rasterizer'],
})
console.log(target, browser.version(), digest)
try {
  for (const run of [mobile, desktop]) {
    const hasTouch = run === mobile
    const p = await browser.newPage({
      offline: target === 'offline',
      hasTouch,
      viewport: hasTouch
        ? { width: 844, height: 390 }
        : { width: 1152, height: 720 },
    })
    const errors = []
    p.on('pageerror', (error) => errors.push(error.message))
    p.setDefaultTimeout(30000)
    const response = await p.goto(url.href, { waitUntil: 'domcontentloaded' })
    if (target !== 'offline') {
      assert.ok(response.ok())
      const body = await response.body()
      if (target === 'live') {
        // The loader also checks the expanded bytes before launching the game.
        assert.ok(
          body.includes('"sha": "' + digest + '"'),
          'Live loader has a different revision',
        )
      } else {
        assert.equal(createHash('sha256').update(body).digest('hex'), digest)
      }
    }
    await p.waitForSelector('#start-game:enabled')
    await run(p)
    assert.deepEqual(errors, [])
    console.log('PASS', run.name)
    await p.close()
  }
} finally {
  await browser.close()
}
