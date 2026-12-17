// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import tailwindcss from '@tailwindcss/vite';
import { caseStudyLinks, caseStudySections } from './src/lib/case-study-markdown.ts';

export default defineConfig({
  site: 'https://jdalbpd.me',
  markdown: {
    processor: satteri({ hastPlugins: [caseStudyLinks, caseStudySections] }),
  },
  vite: { plugins: [tailwindcss()] },
});
