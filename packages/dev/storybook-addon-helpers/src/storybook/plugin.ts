import type { Plugin } from 'vite';
import { csfTransformer } from './csf-transformer.ts';
import type { DocsDefaults } from '../types.ts';

/**
 * Vite plugin to generate the CSF for a given Bento *.stories.tsx file.
 *
 * @param storiesFileRegex - The regex to test the loaded files against.
 * @param defaults - Optional global docs defaults merged under each docs getter's options.
 */
export function generateCSFPlugin(storiesFileRegex: RegExp, defaults?: DocsDefaults): Plugin {
  /** Example file -> stories files whose output embeds its source. */
  const embeddedBy = new Map<string, Set<string>>();

  return {
    name: 'bento-storybook-addon-helpers',
    async load(fileName) {
      if (storiesFileRegex.test(fileName)) {
        this.addWatchFile(fileName);

        return await csfTransformer({
          filePath: fileName,
          defaults,
          onDependency: function trackEmbeddedExample(example) {
            // Hot updates report slash-separated paths, but examples are discovered with `path.join`.
            const file = example.replaceAll('\\', '/');
            const stories = embeddedBy.get(file) ?? new Set<string>();
            embeddedBy.set(file, stories.add(fileName));
          }
        });
      }
      return null;
    },

    // Vite only soft-invalidates a module when a file it imports changes, so the stories module
    // keeps its embedded copy of an edited example's source unless it is updated too.
    hotUpdate({ file, modules }) {
      const stories = embeddedBy.get(file);
      if (!stories) return;

      const { moduleGraph } = this.environment;
      const storyModules = [...stories].flatMap((storiesFile) => [
        ...(moduleGraph.getModulesByFile(storiesFile) ?? [])
      ]);
      return [...modules, ...storyModules];
    }
  };
}
