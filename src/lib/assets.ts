/**
 * Product art served by the stage site. Override with NEXT_PUBLIC_ASSET_BASE
 * (for example "/landing/" once the files are copied into /public/landing).
 */
export const ASSET_BASE = process.env.NEXT_PUBLIC_ASSET_BASE ?? 'https://stage.optq.ai/landing/'

export const asset = (file: string) => `${ASSET_BASE}${file}`

/** Intrinsic pixel sizes, so next/image reserves the right box (no layout shift). */
export const DIMS: Record<string, readonly [number, number]> = {
  'product-inbox.png': [2918, 1530],
  'spotlight-automation.png': [838, 1182],
  'spotlight-messenger.png': [2468, 1238],
  'spotlight-inbox.png': [2480, 1230],
  'spotlight-platform.png': [2548, 1328],
  'bento-fin.png': [1209, 604],
  'bento-workflows.png': [1208, 605],
  'bento-ai-inbox.png': [784, 521],
  'bento-article-suggestions.png': [784, 521],
  'bento-conversation-topics.png': [784, 521],
  'bento-messenger-customizable.png': [1208, 605],
  'bento-messenger-configurable.png': [1208, 605],
  'bento-inbox-ticketing.png': [1208, 605],
  'bento-inbox-configurable.png': [570, 601],
  'bento-inbox-omnichannel.png': [570, 601],
  'bento-inbox-multiplayer.png': [784, 521],
  'bento-inbox-lightning-fast.png': [784, 521],
  'bento-inbox-team-management.png': [784, 521],
  'bento-platform-reporting.png': [1208, 604],
  'bento-platform-customer-data.png': [2460, 1230],
  'avatar-oda.png': [176, 177],
}

export const dims = (file: string) => DIMS[file] ?? ([1200, 600] as const)
