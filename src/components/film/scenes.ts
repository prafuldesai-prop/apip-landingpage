/**
 * Product film storyboard. Every frame is built from the live site's real
 * product art; positions are % of the 16:11 film frame.
 *
 * base   - the large shot for the scene (slow Ken Burns push)
 * layers - floating UI cards that pop in on cue
 * cursor - waypoints the pointer travels to; `click` fires a ripple
 */

export type Layer = {
  file: string
  at: number // seconds into the scene
  x: number // left %
  y: number // top %
  w: number // width %
  from?: 'up' | 'left' | 'right' | 'scale'
  z?: number
  radius?: number
}

export type CursorStep = { at: number; x: number; y: number; click?: boolean }

export type Scene = {
  id: 'automation' | 'messenger' | 'inbox' | 'platform'
  chip: string // the pillar's label, verbatim from content
  tint: string // CSS color var for the backdrop
  dark?: boolean
  duration: number
  base: { file: string; x: number; y: number; w: number; push: [number, number]; radius?: number }
  layers: Layer[]
  cursor: CursorStep[]
}

export const SCENES: Scene[] = [
  {
    id: 'automation',
    chip: 'Automation',
    tint: 'var(--color-tint-blue)',
    duration: 6.5,
    base: { file: 'spotlight-automation.png', x: 52, y: 8, w: 40, push: [1.06, 1], radius: 18 },
    layers: [
      { file: 'bento-workflows.png', at: 0.9, x: 5, y: 12, w: 50, from: 'left', radius: 14 },
      { file: 'bento-conversation-topics.png', at: 2.4, x: 9, y: 56, w: 36, from: 'up', radius: 14 },
    ],
    cursor: [
      { at: 0.4, x: 88, y: 92 },
      { at: 1.8, x: 30, y: 30, click: true },
      { at: 3.4, x: 26, y: 76, click: true },
      { at: 5.0, x: 74, y: 70, click: true },
    ],
  },
  {
    id: 'messenger',
    chip: 'Messenger and Omnichannel',
    tint: 'var(--color-tint-coral)',
    duration: 6.5,
    base: { file: 'spotlight-messenger.png', x: -2, y: 4, w: 104, push: [1.14, 1.02], radius: 0 },
    layers: [
      { file: 'bento-messenger-configurable.png', at: 1.6, x: 50, y: 50, w: 46, from: 'right', radius: 14 },
    ],
    cursor: [
      { at: 0.3, x: 20, y: 88 },
      { at: 1.2, x: 36, y: 34, click: true },
      { at: 3.0, x: 72, y: 70, click: true },
      { at: 4.8, x: 64, y: 84 },
    ],
  },
  {
    id: 'inbox',
    chip: 'Inbox',
    tint: 'var(--color-tint-mint)',
    duration: 6.5,
    base: { file: 'product-inbox.png', x: 2, y: 6, w: 96, push: [1.1, 1], radius: 16 },
    layers: [
      { file: 'bento-inbox-lightning-fast.png', at: 1.6, x: 30, y: 26, w: 40, from: 'scale', radius: 14, z: 3 },
      { file: 'bento-inbox-multiplayer.png', at: 3.4, x: 4, y: 56, w: 34, from: 'up', radius: 14 },
    ],
    cursor: [
      { at: 0.3, x: 86, y: 86 },
      { at: 1.3, x: 50, y: 40, click: true },
      { at: 3.0, x: 48, y: 58, click: true },
      { at: 4.6, x: 22, y: 76, click: true },
    ],
  },
  {
    id: 'platform',
    chip: 'Platform',
    tint: 'var(--color-stage)',
    dark: true,
    duration: 6.5,
    base: { file: 'spotlight-platform.png', x: -1, y: 0, w: 102, push: [1.16, 1.03], radius: 0 },
    layers: [
      { file: 'bento-platform-reporting.png', at: 1.5, x: 52, y: 44, w: 44, from: 'right', radius: 14 },
      { file: 'bento-platform-customer-data.png', at: 3.2, x: 4, y: 52, w: 46, from: 'up', radius: 14 },
    ],
    cursor: [
      { at: 0.3, x: 50, y: 90 },
      { at: 1.3, x: 50, y: 42, click: true },
      { at: 2.8, x: 74, y: 64, click: true },
      { at: 4.6, x: 26, y: 72, click: true },
    ],
  },
]
