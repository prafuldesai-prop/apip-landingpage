// All copy below is taken verbatim from https://stage.optq.ai/ (the single source of truth).
// Do not rewrite strings here; only the presentation layer changes.

import { asset } from '@/lib/assets'
export { asset }

export const nav = {
  brand: 'APIP',
  links: [
    { label: 'Products', href: '#' },
    { label: 'Solutions', href: '#' },
    { label: 'Customers', href: '#' },
    { label: 'Resources', href: '#' },
    { label: 'Pricing', href: '#' },
    { label: 'Developers', href: '/developers' },
  ],
  primary: { label: 'Start free trial', href: '/dashboard' },
  secondary: { label: 'View demo', href: '/dashboard' },
}

export const hero = {
  titleBefore: 'The',
  titleAccent: 'only',
  titleAfter: 'AI customer service solution you need',
  body: "Resolve issues faster and boost customer satisfaction—all while reducing team workload—with the only customer service solution you'll ever need.",
  primary: { label: 'Start free trial', href: '/dashboard' },
  secondary: { label: 'View demo', href: '/dashboard' },
  image: { src: 'product-inbox.png', alt: 'Shared inbox product preview', w: 2918, h: 1530 },
}

export const trusted = {
  label: 'Trusted by +25,000 businesses',
  logos: [
    { src: 'logo-atlassian.svg', alt: 'Atlassian', w: 300, h: 111 },
    { src: 'logo-notion.svg', alt: 'Notion', w: 272, h: 150 },
    { src: 'logo-etoro.svg', alt: 'eToro', w: 256, h: 150 },
    { src: 'logo-hrblock.svg', alt: 'H&R Block', w: 300, h: 131 },
    { src: 'logo-coda.svg', alt: 'Coda', w: 187, h: 150 },
    { src: 'logo-inter.svg', alt: 'Inter', w: 211, h: 150 },
  ],
}

export type Feature = {
  title: string
  body: string
  image?: string
  icon?: string
}

export type Pillar = {
  id: string
  label: string
  title: string
  body: string
  link: { label: string; href: string }
  image: { src: string; alt: string; w: number; h: number }
  benefits: string[]
  features: Feature[]
}

export const automation: Pillar = {
  id: 'automation',
  label: 'Automation',
  title: 'Automate conversations with the power of AI',
  body: "Reduce support volumes and increase customer satisfaction in minutes with Intercom's AI-powered chatbots and automation tools.",
  link: { label: 'Learn more about automation', href: '#automation' },
  image: { src: 'spotlight-automation.png', alt: 'Fin AI chatbot answering a customer question', w: 838, h: 1182 },
  benefits: [
    'Unlock the best AI-powered customer service tools in minutes',
    'Lower your costs with more efficient support teams',
    'Scale support without sacrificing customer experience',
  ],
  features: [
    { title: 'Fin', body: 'Our AI-powered bot automatically and accurately answers support questions with zero training required.', image: 'bento-fin.png' },
    { title: 'Workflows', body: 'Easily build powerful no-code automations with bots, triggers, conditions, and rules—all in one place.', image: 'bento-workflows.png' },
    { title: 'AI-powered Inbox', body: 'Instantly generate replies, recap conversations for other agents, and create new help articles.', image: 'bento-ai-inbox.png' },
    { title: 'Article suggestions', body: 'Immediately recommend helpful content with machine learning—directly in your product.', image: 'bento-article-suggestions.png' },
    { title: 'Conversation topics', body: 'Better understand your customers with AI-powered analysis of support conversations.', image: 'bento-conversation-topics.png' },
  ],
}

export const messenger: Pillar = {
  id: 'messenger',
  label: 'Messenger and Omnichannel',
  title: 'Deliver conversational support where it works best for your customers',
  body: "Our Messenger supports customers when it's most effective—the moment they need help in your product. And with email, SMS, and more, they can also pick whatever channel works best.",
  link: { label: 'Learn more about Messenger and Omnichannel', href: '#messenger' },
  image: { src: 'spotlight-messenger.png', alt: 'Customizable Messenger across channels', w: 2468, h: 1238 },
  benefits: [],
  features: [
    { title: 'Customizable Messenger', body: "It's your Messenger—so have it match your brand with infinite design options.", image: 'bento-messenger-customizable.png' },
    { title: 'Configurable experiences', body: 'Show and hide different content, features—even entire Spaces—to create bespoke Messenger experiences.', image: 'bento-messenger-configurable.png' },
    { title: 'Mobile', body: 'Bring the Messenger to your mobile app with powerful iOS and Android SDKs.', icon: 'mobile' },
    { title: 'Omnichannel messaging', body: "Support customers using their preferred channel—whether that's email, SMS, social, or more.", icon: 'omnichannel' },
    { title: 'Phone', body: 'Centralize your phone support using our integrations (with more coming soon).', icon: 'phone' },
    { title: 'Switch', body: 'Reduce phone wait times by letting customers switch to messaging mid-call.', icon: 'switch' },
  ],
}

export const inbox: Pillar = {
  id: 'inbox',
  label: 'Inbox',
  title: "Maximize team productivity with the world's fastest shared Inbox",
  body: 'Our AI-enhanced Inbox is lightning fast, easy-to-use, and optimized for efficiency—with everything a modern support team needs.',
  link: { label: 'Learn more about our Inbox', href: '#inbox' },
  image: { src: 'spotlight-inbox.png', alt: 'Shared team inbox preview', w: 2480, h: 1230 },
  benefits: ['Faster customer resolutions', 'Prevent team burnout', 'Lower your costs'],
  features: [
    { title: 'Ticketing', body: 'Easily collaborate with colleagues to quickly solve complex problems, as well as allow customers to track progress in real time.', image: 'bento-inbox-ticketing.png' },
    { title: 'Configurable', body: 'Change language, turn on dark mode, save custom views, and more.', image: 'bento-inbox-configurable.png' },
    { title: 'Omnichannel', body: 'See all your support conversations in one place.', image: 'bento-inbox-omnichannel.png' },
    { title: 'Multiplayer', body: 'Collaborate efficiently with teammates in real time thanks to co-presence indicators, notes, and @mentions.', image: 'bento-inbox-multiplayer.png' },
    { title: 'Lightning fast', body: 'Win time back with powerful macros, nonexistent load times, and simple shortcuts that put your entire Inbox a Cmd+K away.', image: 'bento-inbox-lightning-fast.png' },
    { title: 'Team management', body: 'Get more done by optimizing operations with live dashboards, reporting, work management tools, and more.', image: 'bento-inbox-team-management.png' },
  ],
}

export const platform: Pillar = {
  id: 'platform',
  label: 'Platform',
  title: 'A single, powerful, easy-to-use platform',
  body: 'Get all your automation, conversations, tickets, customer data, and reporting working together seamlessly. Maximize team performance by connecting all your other tools to our platform.',
  link: { label: 'Learn more about the Intercom Platform', href: '#platform' },
  image: { src: 'spotlight-platform.png', alt: 'Connected apps and integrations hub', w: 2548, h: 1328 },
  benefits: [
    'Maximize team performance with actionable insights',
    'Stop switching between tools and speed up workflows',
    'See all your data in one place',
  ],
  features: [
    { title: 'Reporting', body: 'Understand and improve the performance of your bots and team with flexible and customizable reports.', image: 'bento-platform-reporting.png' },
    { title: 'Customer data', body: 'View, segment, and filter all your customer data—and model it however works best for your business.', image: 'bento-platform-customer-data.png' },
    { title: 'Behavioral data', body: 'Craft the best customer support experiences using a complete picture of past actions.', icon: 'behavioral' },
    { title: 'Custom Actions', body: 'Power bots and workflows with live customer data stored in other tools—no engineering resources required.', icon: 'actions' },
    { title: 'Apps and integrations', body: 'Get all your tools working as one—and add more to existing workflows—with 300+ apps.', icon: 'apps' },
    { title: 'APIs and webhooks', body: 'Configure Intercom to work best for you with our easy-to-use APIs and webhooks.', icon: 'api' },
  ],
}

export type Testimonial = {
  company: string
  before: string
  highlight: string
  name: string
  role: string
  initials?: string
  avatar?: string
}

export const testimonialRebag: Testimonial = {
  company: 'REBAG',
  before: 'Intercom powers our customer communications, delivering conversions, customer engagement, and personalized support. ',
  highlight: 'The Messenger is the heart of this strategy',
  name: 'Geronimo Chala',
  role: 'Chief Consumer Officer, Rebag',
  initials: 'GC',
}

export const testimonialGodtlevert: Testimonial = {
  company: 'GODTLEVERT',
  before: 'We have almost all of our support channels integrated into one system, making it easy for us to manage our support, as well as take a data-driven approach to continuously improving our service. ',
  highlight: 'take a data-driven approach to continuously improving our service',
  name: 'Oda Skuggedal Wilhelmsen',
  role: 'Nordic Customer Service Manager, Godtlevert',
  avatar: 'avatar-oda.png',
}

export const finalCta = {
  title: 'Combine automation and human support today',
  primary: { label: 'Start free trial', href: '#start' },
  secondary: { label: 'View demo', href: '#demo' },
}

export const footer = {
  brand: 'Aether',
  tagline: 'Work management platform for result-driven teams',
  language: 'English',
  socials: [
    { name: 'instagram', href: 'https://www.instagram.com/' },
    { name: 'facebook', href: 'https://www.facebook.com/' },
    { name: 'x', href: 'https://x.com/' },
    { name: 'youtube', href: 'https://www.youtube.com/' },
    { name: 'linkedin', href: 'https://www.linkedin.com/' },
  ],
  columns: [
    { title: 'Bordio', links: [
      { label: 'Book a Demo', href: '#' },
      { label: 'Pricing', href: '#' },
      { label: 'Contact Us', href: '#' },
    ] },
    { title: 'Resources', links: [
      { label: 'Blog', href: '#' },
      { label: 'Product Roadmap', href: '#' },
      { label: 'Printable Calendars', href: '#' },
      { label: 'Printable Templates', href: '#' },
      { label: 'Useful Tools & Software', href: '#' },
      { label: 'Service Providers', href: '#' },
    ] },
    { title: 'Use cases', links: [
      { label: 'Task Management', href: '#' },
      { label: 'Project Management', href: '#' },
      { label: 'Time Management', href: '#' },
    ] },
    { title: 'Solutions', links: [
      { label: 'Project organizer', href: '#' },
      { label: 'Online project board', href: '#' },
      { label: 'Task board', href: '#' },
      { label: 'Work organizer', href: '#' },
      { label: 'Day organizer', href: '#' },
      { label: 'Online task manager', href: '#' },
      { label: 'Work board', href: '#' },
      { label: 'See all solutions', href: '#' },
      { label: 'Developers', href: '/developers' },
    ] },
  ],
  legal: 'Bordio SIA, Katlakalna 9A, Riga, Latvia © All rights reserved.',
}
