import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

const { theme } = makeColors({
  label: 'Blue arcade',
  roles: { accent: '#3f7fe0', danger: '#ff5468', success: '#3dffa2', warning: '#ffd23f', pro: '#8f7bff' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#040b18',
        'surface-1': '#081326',
        'surface-2': '#0c1b33',
        'surface-3': '#112341',
        'text-primary': '#e6f0ff',
        'text-secondary': '#bccfee',
        'text-muted': '#98adcf',
      },
    },
  },
})

// Deterministic pseudo-random, so the sky is the same on every reload.
const rand = (i: number, salt: number) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return v - Math.floor(v)
}

const TINTS = ['#ffffff', '#cfe0ff', '#ffe9c4', '#9fd8ff']

const STARS = Array.from({ length: 220 }, (_, i) => {
  const x = Math.round(rand(i, 1) * 1600)
  const y = Math.round(rand(i, 2) * 900)
  const r = (0.5 + rand(i, 3) ** 3 * 1.8).toFixed(1)
  const twinkle = i % 4 === 0 ? ` class="star" style="animation-delay:${(i % 11) * 0.7}s"` : ' opacity="0.7"'
  return `<circle${twinkle} cx="${x}" cy="${y}" r="${r}" fill="${TINTS[i % TINTS.length]}"/>`
}).join('')

// Dense dust of tiny stars clustered along the galaxy's diagonal band.
const BAND = Array.from({ length: 260 }, (_, i) => {
  const along = rand(i, 4) * 2000 - 1000
  const across = (rand(i, 5) + rand(i, 6) + rand(i, 7) - 1.5) * 150
  const r = (0.4 + rand(i, 8) * 0.9).toFixed(1)
  return `<circle cx="${Math.round(along)}" cy="${Math.round(across)}" r="${r}" fill="${TINTS[i % TINTS.length]}" opacity="0.8"/>`
}).join('')

const cloud = (x: number, y: number, rx: number, ry: number, id: string) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`

const glow = (id: string, color: string, opacity: number) =>
  `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${opacity}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`

const SCENE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
<style>
.star { animation: twinkle 5s ease-in-out infinite; }
@keyframes twinkle { 0%, 100% { opacity: 0.2 } 50% { opacity: 1 } }
.haze { animation: breathe 16s ease-in-out infinite; }
@keyframes breathe { 0%, 100% { opacity: 0.75 } 50% { opacity: 1 } }
.comet { animation: fly 14s linear infinite; opacity: 0; }
@keyframes fly { 0% { transform: translate(0, 0); opacity: 0 } 3% { opacity: 1 } 14% { transform: translate(520px, 210px); opacity: 0 } 100% { opacity: 0 } }
</style>
<defs>
<linearGradient id="space" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="#02050d"/><stop offset="0.5" stop-color="#071433"/><stop offset="1" stop-color="#02050d"/>
</linearGradient>
${glow('blue', '#3f7fe0', 0.45)}
${glow('violet', '#8f7bff', 0.4)}
${glow('cyan', '#35d6e8', 0.3)}
${glow('core', '#ffe9c4', 0.45)}
<radialGradient id="dwarf" cx="0.5" cy="0" r="0.35"><stop offset="0" stop-color="#ffffff"/><stop offset="0.6" stop-color="#e4f3ff"/><stop offset="1" stop-color="#6fa8ee"/></radialGradient>
</defs>
<rect width="1600" height="900" fill="url(#space)"/>
${STARS}
<g transform="translate(800 450) rotate(-28)">
<g class="haze">
${cloud(0, 0, 1050, 210, 'blue')}
${cloud(-380, -40, 420, 130, 'violet')}
${cloud(420, 50, 460, 140, 'cyan')}
${cloud(120, -10, 420, 120, 'violet')}
${cloud(60, 0, 300, 100, 'core')}
</g>
${BAND}
</g>
<g transform="translate(140 0)">
<circle cx="800" cy="1960" r="1200" fill="url(#dwarf)"/>
<g fill="none" stroke="#8fc4ff" stroke-linecap="round" opacity="0.35">
<path d="M420 835q380 -55 760 0" stroke-width="5"/><path d="M300 885q500 -70 1000 0" stroke-width="9"/>
</g>
</g>
<path class="comet" d="M220 110l100 40" stroke="#cfeaff" stroke-width="3" stroke-linecap="round"/>
</svg>`

const LOOK: ThemeSetArgs = {
  colors: theme,
  overrideColorScheme: 'dark',
  backdrop: { scene: 'arcade', glass: { blur: 4, tint: '#040b18', opacity: 0.55 } },
  style: {
    Text: { fontSize: 15, lineHeight: 24 },
    Heading: { color: '#00f0ff', fontFamily: ['mono'], fontWeight: 'bold', letterSpacing: 2 },
    UserMessage: {
      color: '#ffffff',
      backgroundColor: '#12448f',
      fill: { gradient: { angle: 90, stops: ['#12448f', '#0b2a66'] } },
      radius: [18, 18, 2, 18],
      borderColor: '#3f7fe0',
      borderWidth: 2,
      shadow: { blur: 18, color: '#3f7fe0aa' },
      padding: 14,
    },
    AssistantMessage: {
      color: '#e6f0ff',
      backgroundColor: '#081326',
      radius: 6,
      borderColor: '#00f0ff',
      borderWidth: 1,
      shadow: { blur: 14, color: '#00f0ff66' },
      padding: 16,
    },
    ToolUse: {
      color: '#3dffa2',
      fontFamily: ['mono'],
      backgroundColor: '#06130f',
      borderColor: '#3dffa2',
      borderWidth: 1,
      radius: 2,
      paddingX: 10,
    },
  },
  sound: {
    ambience: { layers: [{ wave: 'triangle', drone: true, notes: ['A2', 'E3'], gain: 0.08 }], reverb: 0.4 },
    cues: {
      send: { layers: [{ wave: 'square', notes: ['E5', 'A5'], step: 0.07, gain: 0.1 }] },
      done: { layers: [{ wave: 'square', notes: ['C5', 'E5', 'G5', 'C6'], step: 0.09, gain: 0.1 }] },
      error: { layers: [{ wave: 'saw', notes: ['A3', 'F3'], step: 0.15, gain: 0.1 }] },
    },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.theme.set(LOOK)
    $.ui.status('INSERT COIN')
    $.ui.toast('Blue arcade loaded. Press the speaker to hear it.')

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A white dwarf rising on the horizon under the Milky Way" isInteractive />
  })
}
