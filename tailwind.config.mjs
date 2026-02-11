/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: '#314158',
					dark: '#0F172B',
				},
				accent: {
					purple: '#9580FF',
					cyan: '#00D9FF',
				}
			},
			fontFamily: {
				mono: ['Fira Code', 'monospace'],
			},
		},
	},
	plugins: [],
}
