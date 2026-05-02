import type { Config } from 'tailwindcss'

// In Tailwind v4, design tokens live in globals.css @theme block.
// This file only provides IDE type support — no theme extensions needed.
const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}

export default config
