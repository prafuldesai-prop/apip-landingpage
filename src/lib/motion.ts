/** Motion tokens. Mirror the CSS easing tokens in globals.css. */
export const ease = {
  out: [0.16, 1, 0.3, 1] as const, // --ease-out
  spring: [0.32, 0.72, 0, 1] as const, // --ease-spring
}

export const duration = {
  fast: 0.3,
  base: 0.6,
  slow: 0.9,
}

export const spring = {
  snappy: { type: 'spring', stiffness: 320, damping: 32 } as const,
  soft: { type: 'spring', stiffness: 140, damping: 20 } as const,
  pop: { type: 'spring', stiffness: 260, damping: 18 } as const,
}
