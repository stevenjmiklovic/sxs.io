import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// heading_ids gives headings stable github-style ids so the thesis route can build
		// its table of contents (with github-slugger) from the same headings.
		...mdsvex({ extensions: ['.md'], heading_ids: true }),
		sveltekit({
			extensions: ['.svelte', '.md'],
			adapter: adapter({
				pages: 'build',
				assets: 'build',
				fallback: undefined,
				precompress: false,
				strict: true
			})
		})
	]
});
