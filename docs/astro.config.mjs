// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
  site: 'https://dusa.rocks',
  integrations: [
    starlight({
      title: 'Dusa',
      description: 'Documentation for the Dusa language',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/robsimmons/dusa' }],
      customCss: [
        './src/custom.css',
        '@fontsource/fira-mono/400.css',
        '@fontsource/fira-mono/500.css',
        '@fontsource/fira-mono/700.css',
        '@fontsource/fira-sans/100.css',
        '@fontsource/fira-sans/200.css',
        '@fontsource/fira-sans/300.css',
        '@fontsource/fira-sans/400.css',
        '@fontsource/fira-sans/500.css',
        '@fontsource/fira-sans/600.css',
        '@fontsource/fira-sans/700.css',
        '@fontsource/fira-sans/800.css',
        '@fontsource/fira-sans-condensed/400.css',
      ],
      sidebar: [
        {
          label: 'Dusa is...',
          items: [
            { label: 'Graph exploration', link: '/docs/introductions/graph/' },
            { label: 'Datalog', link: '/docs/introductions/datalog/' },
            { label: 'Answer set programming', link: '/docs/introductions/asp/' },
          ],
        },
        {
          label: 'Language Reference',
          items: [
            { label: 'Declarations', link: '/docs/language/declarations/' },
            { label: 'Facts', link: '/docs/language/facts/' },
            { label: 'Choices', link: '/docs/language/choice/' },
            { label: 'Rules', link: '/docs/language/rules/' },
            { label: 'Terms and variables', link: '/docs/language/terms/' },
            { label: 'Constraints', link: '/docs/language/constraints/' },
            { label: 'Builtins', link: '/docs/language/builtin/' },
            { label: 'Lazy predicates', link: '/docs/language/lazy/' },
            { label: 'Syntax specification', link: '/docs/language/syntax/' },
          ],
        },
        {
          label: 'JavaScript API',
          items: [
            { label: 'class Dusa', link: '/docs/api/dusa/' },
            { label: 'Terms', link: '/docs/api/terms/' },
            { label: 'class DusaSolution', link: '/docs/api/dusasolution/' },
            { label: 'Helpers', link: '/docs/api/helpers/' },
            { label: 'Using Dusa in JS', link: '/docs/api/importing/' },
          ],
        },
      ],
    }),
  ],
});
