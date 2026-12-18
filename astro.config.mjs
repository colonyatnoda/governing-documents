import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readdirSync, writeFileSync } from 'node:fs';

// Keep bookmarked Jekyll URLs, including section fragments, working on Pages.
const legacyLinks = {
  name: 'legacy-html-links',
  hooks: {
    'astro:build:done': ({ dir }) => {
      for (const file of readdirSync('src/content/docs')) {
        if (!file.endsWith('.md') || file === 'index.md') continue;
        const slug = file.slice(0, -3);
        writeFileSync(new URL(slug + '.html', dir),
          `<!doctype html><meta charset="utf-8"><title>Page moved</title>
<script>location.replace('./${slug}/' + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0;url=./${slug}/"><a href="./${slug}/">Continue</a>`);
      }
    },
  },
};

export default defineConfig({
  site: 'https://colonyatnoda.github.io',
  base: '/governing-documents',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'The Colony at NoDa',
      customCss: ['./src/styles/colony.css'],
      components: { SiteTitle: './src/components/SiteTitle.astro' },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/colonyatnoda/governing-documents' }],
      sidebar: [
        { label: 'Overview', link: '/' },
        'documents',
        'rules-and-regulations',
        { label: 'Master Association', items: ['master-declarations', 'master-declarations-amendment', 'master-bylaws'] },
        { label: 'Lofts', items: ['lofts-declarations', 'lofts-bylaws'] },
        { label: 'Shops', items: ['shops-declarations', 'shops-bylaws'] },
        { label: 'Property records', items: ['records', 'records/plats', 'records/easements', 'records/parking', 'records/history'] },
      ],
    }),
    legacyLinks,
  ],
});
