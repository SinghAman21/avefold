import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, Copy, MapPin, Moon, Sun } from 'lucide-react'
import LanyardBadge from '@/components/ui/lanyard-badge'
import logo from '../avefold-wordmark.png'
import { Button } from '@/components/ui/button'
import './App.css'

const email = 'work.singhaman@gmail.com'
const skills = ['Go', 'React', 'PostgreSQL', 'AWS']
function Dots({ dark }: { dark: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const pointer = useRef<{x: number, y: number} | null>(null)
  useLayoutEffect(() => {
    const el = canvas.current!
    const context = el.getContext('2d')
    if (!context) return
    const ctx = context
    el.classList.add('ready')
    const fine = matchMedia('(pointer: fine) and (hover: hover)')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const radius = 200
    const clearRadius = 14
    const active = new Map<number, { x: number, y: number, dx: number, dy: number, strength: number }>()
    const rest = document.createElement('canvas')
    const restCtx = rest.getContext('2d')!
    let cols = 0, rows = 0, frame = 0, last = 0
    let px = 0, py = 0, inside = false
    let resolution: MediaQueryList

    function dot(x: number, y: number, strength: number) {
      const r = 1 + strength * 1.1
      ctx.beginPath()
      ctx.arc(x, y, r + .65, 0, Math.PI * 2)
      ctx.fillStyle = dark ? '#0003' : '#ffffff88'
      ctx.fill()
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fillStyle = dark ? '#344139' : y < 50 ? '#d9d3ce' : '#e5dfda'
      ctx.fill()
      if (strength) {
        ctx.globalAlpha = strength
        ctx.fillStyle = dark ? '#89968b' : '#89837e'
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }

    function paint(now: number) {
      frame = 0
      const dt = Math.min(60, now - last)
      last = now
      if (inside) {
        const col = Math.floor(px / 24), row = Math.floor(py / 24)
        const reach = Math.ceil(radius / 24) + 1
        for (let j = Math.max(row - reach, 0); j <= Math.min(row + reach, rows - 1); j++) {
          for (let i = Math.max(col - reach, 0); i <= Math.min(col + reach, cols - 1); i++) {
            const key = j * cols + i
            if (active.has(key)) continue
            const x = 12 + i * 24, y = 12 + j * 24
            if (Math.hypot(x - px, y - py) < radius)
              active.set(key, { x, y, dx: 0, dy: 0, strength: 0 })
          }
        }
      }
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, el.width, el.height)
      ctx.drawImage(rest, 0, 0)
      ctx.setTransform(Math.min(devicePixelRatio, 2), 0, 0, Math.min(devicePixelRatio, 2), 0, 0)
      // Remove each static mark before drawing its displaced position.
      for (const d of active.values()) ctx.clearRect(d.x - 4, d.y - 4, 8, 8)
      let moving = false
      for (const [key, d] of active) {
        const x = d.x - px, y = d.y - py
        const distance = Math.hypot(x, y)
        const t = Math.min(1, distance / radius)
        const influence = inside ? (1 - t * t) ** 2 : 0
        const k = Math.min(1, t * 5)
        const push = 15 * k * k * (3 - 2 * k) * influence + Math.max(0, clearRadius - distance) * influence
        const scale = distance ? push / distance : push
        const ease = 1 - Math.exp(-dt / (influence ? 43 : 92))
        const dx = (distance ? x : 1) * scale + (inside ? Math.sin(now * .003 + d.x * .03 + d.y * .02) * influence : 0)
        const dy = y * scale
        d.dx += (dx - d.dx) * ease
        d.dy += (dy - d.dy) * ease
        d.strength += (influence - d.strength) * ease
        if (Math.abs(dx - d.dx) + Math.abs(dy - dy) + 10 * Math.abs(influence - d.strength) < (influence ? .025 : .25)) {
          d.dx = dx
          d.dy = dy
          d.strength = influence
          if (!influence) active.delete(key)
        } else moving = true
        if (!inside || Math.hypot(d.x + d.dx - px, d.y + d.dy - py) >= clearRadius)
          dot(d.x + d.dx, d.y + d.dy, d.strength)
      }
      if (moving || inside) frame = requestAnimationFrame(paint)
    }
    function schedule() {
      if (frame || document.hidden) return
      last = performance.now() - 16
      frame = requestAnimationFrame(paint)
    }
    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      inside = false
      pointer.current = null
      active.clear()
      if (document.hidden) return
      const scale = Math.min(devicePixelRatio, 2)
      el.width = Math.round(el.clientWidth * scale)
      el.height = Math.round(el.clientHeight * scale)
      rest.width = el.width
      rest.height = el.height
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      cols = Math.ceil(el.clientWidth / 24)
      rows = Math.ceil(el.clientHeight / 24)
      for (let j = 0; j < rows; j++)
        for (let i = 0; i < cols; i++) dot(12 + i * 24, 12 + j * 24, 0)
      restCtx.drawImage(el, 0, 0)
      resolution?.removeEventListener('change', reset)
      resolution = matchMedia(`(resolution: ${devicePixelRatio}dppx)`)
      resolution.addEventListener('change', reset)
    }
    function leave() {
      inside = false
      pointer.current = null
      if (active.size) schedule()
    }
    function move(e: PointerEvent) {
      if (document.hidden || reduced.matches || !fine.matches || e.pointerType === 'touch') return leave()
      px = e.clientX
      py = e.clientY
      inside = true
      pointer.current = { x: px, y: py }
      schedule()
    }
    const previous = pointer.current
    reset()
    if (previous && fine.matches && !reduced.matches && !document.hidden) {
      px = previous.x
      py = previous.y
      inside = true
      pointer.current = previous
      paint(performance.now())
    }
    const controller = new AbortController()
    const options = { signal: controller.signal }
    window.addEventListener('resize', reset, options)
    window.addEventListener('pointermove', move, options)
    window.addEventListener('pointercancel', leave, options)
    window.addEventListener('blur', leave, options)
    document.documentElement.addEventListener('pointerleave', leave, options)
    document.addEventListener('visibilitychange', reset, options)
    reduced.addEventListener('change', reset, options)
    fine.addEventListener('change', reset, options)
    return () => {
      controller.abort()
      resolution?.removeEventListener('change', reset)
      cancelAnimationFrame(frame)
    }
  }, [dark])
  return <canvas ref={canvas} className="dots" aria-hidden="true" />
}

function Contact() {
  const [label, setLabel] = useState('Copy email')
  const timer = useRef(0)
  useLayoutEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(email)
      setLabel('Copied email')
    } catch {
      setLabel('Could not copy')
    }
    timer.current = window.setTimeout(() => setLabel('Copy email'), 2000)
  }
  return (
    <>
      <p className="eyebrow">Let's connect</p>
      <h2>Building useful software.</h2>
      <p>I build practical web products, from clear interfaces to reliable backend systems.</p>
      <div className="contact">
        <a href={'mailto:' + email}>{email}</a>
        <Button onClick={copy} aria-live="polite">
          {label === 'Copied email' ? <Check /> : <Copy />} {label}
        </Button>
      </div>
    </>
  )
}

function App() {
  const [dark, setDark] = useState(() =>
    localStorage.getItem('theme') === 'dark' ||
    (localStorage.getItem('theme') === null && matchMedia('(prefers-color-scheme: dark)').matches),
  )
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#111715' : '#f1ebe6')
  }, [dark])

  return (
    <>

      <header>
        <p>Aman Singh <span>/</span> Profile</p>
        <Button variant="outline" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
          onClick={() => {
            localStorage.setItem('theme', dark ? 'light' : 'dark')
            setDark(!dark)
          }}>
          {dark ? <Sun /> : <Moon />} {dark ? 'Light mode' : 'Dark mode'}
        </Button>
      </header>
      <main>
        <LanyardBadge front={<>
          <div className="wordmark">
            <img src={logo} alt="AveFold" draggable={false} />
            <canvas width="564" height="150" hidden aria-hidden="true" />
          </div>
          <svg className="waves" viewBox="0 0 320 140" aria-hidden="true">
            {Array.from({ length: 38 }, (_, i) => (
              <path key={i} d={`M-1 ${22+i*2.4} C95 ${175-i*3.5} 186 ${-65+i*4.5} 321 ${75-i*1.4}`} />
            ))}
          </svg>
          <h1>Aman Singh</h1>
          <p className="role">Software Engineer</p>
          <p className="location"><MapPin /> Mumbai, India</p>
          <ul aria-label="Technical skills">{skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </>} back={<>
          <Contact />
          <nav>
            <a href="https://singhaman.me/">Portfolio <ArrowUpRight /></a>
            <a href="https://singhaman.me/resume">Resume <ArrowUpRight /></a>
          </nav>
        </>} />
      </main>
      <Dots dark={dark} />
    </>
  )
}

export default App
