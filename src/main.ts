import './style.css'
import { renderer, scene, camera, group, morphTo, updateText, tick as tickParticles } from './sphere/particles'

import { init as initControls, tick as tickControls, state } from './sphere/controls'
import { animateFact, onPlanetSelect } from './sphere/ui'

initControls()

// start in light mode on the sphere
document.documentElement.style.setProperty('--accent', '#000000')
const bgGlow = document.getElementById('bg-glow')
if (bgGlow) bgGlow.style.color = 'transparent'

morphTo('sphere')

const shapeButtons = document.querySelectorAll('.sidebar-nav .nav-item[data-shape]')

shapeButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    shapeButtons.forEach(b => b.classList.remove('active'))

    const target = e.currentTarget as HTMLElement
    target.classList.add('active')

    const shape = target.getAttribute('data-shape')
    if (shape) morphTo(shape)
  })
})

const textInput = document.querySelector('.text-input') as HTMLInputElement
const textGroupEl = document.querySelector('.nav-item-group') as HTMLElement
const textHeaderEl = document.querySelector('.nav-item-header') as HTMLElement

function activateText(): void {
  updateText(textInput?.value.trim() || 'XEE')
  shapeButtons.forEach(b => b.classList.remove('active'))
  textGroupEl?.classList.add('active')
  morphTo('text')
}

textHeaderEl?.addEventListener('click', activateText)

textInput?.addEventListener('input', () => {
  updateText(textInput.value.trim() || 'XEE')
  shapeButtons.forEach(b => b.classList.remove('active'))
  textGroupEl?.classList.add('active')
  morphTo('text')
})

textInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') activateText()
})

// picking a shape turns text off
shapeButtons.forEach(btn => {
  btn.addEventListener('click', () => textGroupEl?.classList.remove('active'))
})

const btnEnterPlanets = document.getElementById('btn-enter-planets') as HTMLElement
const btnExitPlanets = document.getElementById('btn-exit-planets') as HTMLElement

btnEnterPlanets.addEventListener('click', () => {
  document.body.classList.replace('theme-light', 'theme-dark')
  planetButtons.forEach(b => b.classList.remove('active'))
  document.querySelector('.planet-nav-item[data-target="mercury"]')?.classList.add('active')
  morphTo('mercury')
  animateFact('mercury')
})

btnExitPlanets.addEventListener('click', () => {
  document.body.classList.replace('theme-dark', 'theme-light')

  // back to black and white
  document.documentElement.style.setProperty('--accent', '#000000')
  if (bgGlow) bgGlow.style.color = 'transparent'

  // go back to the shape that was active before (text counts too)
  if (textGroupEl?.classList.contains('active')) {
    morphTo('text')
    return
  }
  const activeBtn = document.querySelector('.sidebar-nav .nav-item.active[data-shape]') as HTMLElement | null
  morphTo(activeBtn?.getAttribute('data-shape') || 'sphere')
})

const planetButtons = document.querySelectorAll('.planet-nav-item')
planetButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    planetButtons.forEach(b => b.classList.remove('active'))
    const target = e.currentTarget as HTMLElement
    target.classList.add('active')
    const planet = target.getAttribute('data-target')
    if (planet) {
      morphTo(planet)
      animateFact(planet)
    }
  })
})

// render loop
function animate(time: number = 0): void {
  requestAnimationFrame(animate)

  const t = time * 0.001

  tickControls()

  group.rotation.x = state.rotX + (group.userData.swayX || 0)
  group.rotation.y = state.rotY + (group.userData.swayY || 0)

  camera.position.z = state.zoom

  tickParticles(t, state.mouse.x, state.mouse.y, state.isDrag)

  renderer.render(scene, camera)
}

animate()
