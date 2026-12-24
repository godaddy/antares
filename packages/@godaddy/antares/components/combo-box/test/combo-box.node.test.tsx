import { describe, expect, it } from 'vitest';
import { renderToString } from 'react-dom/server';
import { AsyncExample } from '../examples/async';
import { DefaultExample } from '../examples/default';
import { ControlledExample } from '../examples/controlled';
import { DisabledExample } from '../examples/disabled';
import { WithDescriptionExample } from '../examples/with-description';

describe('@godaddy/antares', function antares() {
  describe('#ComboBox', function comboBox() {
    describe('#examples', function examples() {
      it('renders default example', function defaultRender() {
        const result = renderToString(<DefaultExample />);
        expect(result).toMatchSnapshot();
      });

      it('renders controlled example', function controlled() {
        const result = renderToString(<ControlledExample />);
        expect(result).toMatchSnapshot();
      });

      it('renders disabled example', function disabled() {
        const result = renderToString(<DisabledExample />);
        expect(result).toMatchSnapshot();
      });

      it('renders with description example', function withDescription() {
        const result = renderToString(<WithDescriptionExample />);
        expect(result).toMatchSnapshot();
      });

      it('renders async example', function async() {
        const result = renderToString(<AsyncExample />);
        expect(result).toMatchSnapshot();
      });
    });
  });
});
