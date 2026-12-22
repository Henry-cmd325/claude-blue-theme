import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Clear sky by day, deep ocean by night.
const { theme, problems } = makeColors({
  label: 'Blue ocean',
  roles: { accent: '#12448f', danger: '#b8323a', success: '#1f7a55', warning: '#9a6410', pro: '#5b52b8' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#c2d5ef',
        'surface-1': '#d2e1f5',
        'surface-2': '#e3edfa',
        'text-primary': '#07142b',
        'text-secondary': '#1b2f52',
        'text-muted': '#2c4064',
      },
    },
  },
  dark: {
    roles: { accent: '#3f7fe0' },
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

const LOOK: ThemeSetArgs = { colors: theme }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
