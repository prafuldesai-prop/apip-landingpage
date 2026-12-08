import {
  ArrowsLeftRight,
  ChartLineUp,
  ChatsCircle,
  Code,
  DeviceMobile,
  Lightning,
  Phone,
  PuzzlePiece,
} from '@phosphor-icons/react/dist/ssr'
import type { Icon } from '@phosphor-icons/react'

/** Feature icon keys used in content/landing.ts. One family (Phosphor, duotone). */
export const FEATURE_ICONS: Record<string, Icon> = {
  mobile: DeviceMobile,
  omnichannel: ChatsCircle,
  phone: Phone,
  switch: ArrowsLeftRight,
  behavioral: ChartLineUp,
  actions: Lightning,
  apps: PuzzlePiece,
  api: Code,
}
