# claude-blue-theme

A dark blue space theme for Claude Code sessions in the Claude desktop app: the Milky Way, a white dwarf on the horizon, styled messages and optional sounds. Dark mode only.

## Install

In the desktop app: click **+** next to the prompt box, then **Plugins**, add the marketplace `Henry-cmd325/claude-blue-theme`, then add the `blue-theme` plugin.

In a terminal:

```bash
claude plugin install blue-theme --marketplace Henry-cmd325/claude-blue-theme
```

The theme shows in the desktop and mobile apps, not in the terminal. Press the speaker in the session title bar to hear the sounds.

## Change the look

Edit the colors and the scene in `hooks/register.tsx`.
