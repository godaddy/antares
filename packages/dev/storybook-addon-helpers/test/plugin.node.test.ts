import { describe, it, expect, vi } from 'vitest';
import path from 'node:path';

vi.mock('../src/storybook/csf-transformer.ts', () => ({
  csfTransformer: vi.fn().mockResolvedValue('mocked-csf-output')
}));

import { generateCSFPlugin } from '../src/storybook/plugin.ts';
import { csfTransformer } from '../src/storybook/csf-transformer.ts';

describe('generateCSFPlugin', function pluginTests() {
  it('should return a plugin with the correct name', function testPluginName() {
    const plugin = generateCSFPlugin(/\.stories\.tsx$/);
    expect(plugin.name).toBe('bento-storybook-addon-helpers');
  });

  it('should call addWatchFile and csfTransformer when filename matches', async function testMatchingFile() {
    const plugin = generateCSFPlugin(/\.stories\.tsx$/);
    const addWatchFile = vi.fn();
    const result = await (plugin.load as Function).call({ addWatchFile }, 'button.stories.tsx');

    expect(addWatchFile).toHaveBeenCalledWith('button.stories.tsx');
    expect(csfTransformer).toHaveBeenCalledWith(
      expect.objectContaining({ filePath: 'button.stories.tsx', defaults: undefined })
    );
    expect(result).toBe('mocked-csf-output');
  });

  it('forwards docsDefaults to csfTransformer', async function testForwardsDefaults() {
    const defaults = { categories: { Events: [/^on/] } };
    const plugin = generateCSFPlugin(/\.stories\.tsx$/, defaults);
    const addWatchFile = vi.fn();
    await (plugin.load as Function).call({ addWatchFile }, 'button.stories.tsx');

    expect(csfTransformer).toHaveBeenCalledWith(expect.objectContaining({ filePath: 'button.stories.tsx', defaults }));
  });

  it('should return null when filename does not match', async function testNonMatchingFile() {
    const plugin = generateCSFPlugin(/\.stories\.tsx$/);
    const addWatchFile = vi.fn();
    const result = await (plugin.load as Function).call({ addWatchFile }, 'button.tsx');

    expect(addWatchFile).not.toHaveBeenCalled();
    expect(result).toBeNull();
  });

  it('hot-updates the stories module when an example it embeds changes', async function testExampleHotUpdate() {
    const actual = await vi.importActual<typeof import('../src/storybook/csf-transformer.ts')>(
      '../src/storybook/csf-transformer.ts'
    );
    vi.mocked(csfTransformer).mockImplementationOnce(actual.csfTransformer);
    const fixture = path.join(__dirname, 'fixtures/examples-fixture');
    const storiesFile = path.join(fixture, 'widget.stories.tsx');
    const plugin = generateCSFPlugin(/\.stories\.tsx$/);
    await (plugin.load as Function).call({ addWatchFile: vi.fn() }, storiesFile);

    const storiesModule = { id: storiesFile };
    const environment = {
      moduleGraph: { getModulesByFile: (file: string) => (file === storiesFile ? new Set([storiesModule]) : undefined) }
    };
    const hotUpdate = (file: string, modules: object[] = []) =>
      (plugin.hotUpdate as Function).call({ environment }, { file: file.replaceAll('\\', '/'), modules });

    const exampleModule = { id: path.join(fixture, 'examples/primary.tsx') };
    expect(hotUpdate(exampleModule.id, [exampleModule])).toEqual([exampleModule, storiesModule]);
    expect(hotUpdate(path.join(fixture, 'examples/widget-playground.tsx'))).toBeUndefined();
    expect(hotUpdate(path.join(fixture, 'examples/ignored.tsx'))).toBeUndefined();
  });

  it('matches hot updates for examples discovered with Windows separators', async function testWindowsExamplePath() {
    vi.mocked(csfTransformer).mockImplementationOnce(async function windowsExample({ onDependency }) {
      onDependency?.('C:\\repo\\widget\\examples\\primary.tsx');
      return '';
    });
    const plugin = generateCSFPlugin(/\.stories\.tsx$/);
    await (plugin.load as Function).call({ addWatchFile: vi.fn() }, 'C:/repo/widget/widget.stories.tsx');

    const storiesModule = { id: 'C:/repo/widget/widget.stories.tsx' };
    const environment = { moduleGraph: { getModulesByFile: () => new Set([storiesModule]) } };
    const result = (plugin.hotUpdate as Function).call(
      { environment },
      { file: 'C:/repo/widget/examples/primary.tsx', modules: [] }
    );
    expect(result).toEqual([storiesModule]);
  });
});
