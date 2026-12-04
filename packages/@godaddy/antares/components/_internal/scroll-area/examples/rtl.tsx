import { RTLProvider } from '#utils/rtl-locale-provider.tsx';
import { DefaultExample } from './default.tsx';

/**
 * The fade and controls follow the logical reading direction.
 * @order 2
 */
export function RTLExample() {
  return (
    <RTLProvider>
      <DefaultExample />
    </RTLProvider>
  );
}
