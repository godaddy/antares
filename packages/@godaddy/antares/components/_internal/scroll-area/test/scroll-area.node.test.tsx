import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { DefaultExample } from '../examples/default.tsx';

describe('@godaddy/antares', function packageTests() {
  describe('#ScrollArea', function scrollAreaTests() {
    it('renders without overflow state on the server', function render() {
      expect(renderToString(<DefaultExample />)).toMatchSnapshot();
    });
  });
});
