// Run in the browser console on a fresh profile page with motion enabled.
(async () => {
  const stage = document.querySelector('.badge-body')
  const front = document.querySelector('.front')
  const copy = document.querySelector('.contact button')
  const tick = () => new Promise(resolve => setTimeout(resolve, 40))
  const check = (ok, message) => { if (!ok) throw Error(message) }
  const original = Object.getOwnPropertyDescriptor(navigator, 'clipboard')
  try {
    // Synthetic pointer events cannot capture a physical pointer.
    stage.setPointerCapture = () => {}
    for (const [dx, back] of [[69, false], [-70, true], [80, false]]) {
      for (const type of ['pointerdown', 'pointermove', 'pointerup']) {
        stage.dispatchEvent(new PointerEvent(type, {
          bubbles: true, isPrimary: true, clientX: 150 + (type === 'pointerdown' ? 0 : dx),
        }))
      }
      await tick()
      check(front.inert === back, 'drag ' + dx)
    }
    const flip = document.querySelector('.controls button')
    flip.focus()
    flip.click()
    await tick()
    check(front.inert && document.activeElement === stage, 'flip focus')
    let value
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true, value: { writeText: async text => { value = text } },
    })
    copy.click()
    await tick()
    check(value === document.querySelector('.contact a').textContent && copy.innerText.includes('Copied email'), 'copy')
    navigator.clipboard.writeText = async () => { throw Error('denied') }
    copy.click()
    await tick()
    check(copy.innerText.includes('Could not copy'), 'denied')
    flip.click()
    await tick()
    check(!front.inert && document.activeElement === stage, 'return focus')
    console.log('Profile checks passed')
  } finally {
    delete stage.setPointerCapture
    if (original) Object.defineProperty(navigator, 'clipboard', original)
    else delete navigator.clipboard
  }
})()
