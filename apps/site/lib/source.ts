import { blocks, docs, components } from 'fumadocs-mdx:collections/server';
import { type InferPageType, loader, multiple } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';

/**
 * Component folders whose README documents a concept rather than a component. They keep their
 * source beside the components that consume it but are published under `/docs/guidance`.
 */
const GUIDANCE_FOLDERS = ['structure', 'responsive'];
const isGuidance = (path: string) => GUIDANCE_FOLDERS.some((folder) => path.startsWith(`${folder}/`));

/**
 * Prefix component paths with `components/` (or `guidance/` for concept pages) and map
 * `…/README.mdx` → `…/<folder>.mdx` so fumadocs serves them at /docs/components/* and /docs/guidance/*.
 */
function toComponentsSource() {
  const raw = components.toFumadocsSource();
  return {
    ...raw,
    files: [
      ...raw.files.map((file) => ({
        ...file,
        path: `${isGuidance(file.path) ? 'guidance' : 'components'}/${file.path.replace(/\/README\.mdx$/, '.mdx')}`
      })),
      { type: 'meta', path: 'guidance/meta.json', data: { title: 'Guidance', defaultOpen: true, pages: ['...'] } }
    ] as ReturnType<typeof components.toFumadocsSource>['files']
  };
}

/**
 * Maps the catalog README to the index route and block READMEs to their slugs.
 *
 * @returns A Fumadocs source with `blocks/`-prefixed paths under `/docs`.
 */
function toBlocksSource() {
  const raw = blocks.toFumadocsSource();
  return {
    ...raw,
    files: raw.files.map((file) => ({
      ...file,
      path: `blocks/${file.path === 'README.mdx' ? 'index.mdx' : file.path.replace(/\/README\.mdx$/, '.mdx')}`
    })) as ReturnType<typeof blocks.toFumadocsSource>['files']
  };
}

export const source = loader(
  multiple({
    root: docs.toFumadocsSource(),
    components: toComponentsSource(),
    blocks: toBlocksSource()
  }),
  {
    baseUrl: '/docs',
    plugins: [lucideIconsPlugin()]
  }
);

export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, 'image.png'];

  return {
    segments,
    url: `/og/docs/${segments.join('/')}`
  };
}

export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = await page.data.getText('processed');

  return `# ${page.data.title}

${processed}`;
}
