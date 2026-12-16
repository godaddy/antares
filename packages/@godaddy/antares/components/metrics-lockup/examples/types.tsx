import { MetricsLockup, Text } from '@godaddy/antares';

/**
 * The parts of a MetricsLockup are slotted children, not props.
 * @ignore
 */
export function TypesExample({ invalidProps = false }: { invalidProps?: boolean }) {
  return (
    <>
      <MetricsLockup>
        <Text slot="value">$1,234.56</Text>
      </MetricsLockup>
      {invalidProps ? (
        <>
          {/* @ts-expect-error - put a Heading or Text in the title slot */}
          <MetricsLockup title="Total Revenue" />
          {/* @ts-expect-error - put a Text in the value slot */}
          <MetricsLockup data="$1,234.56" />
          {/* @ts-expect-error - put an Icon in the positive, negative, or neutral slot */}
          <MetricsLockup trend="positive" />
          {/* @ts-expect-error - put the value and description in a Flex row */}
          <MetricsLockup compact />
        </>
      ) : null}
    </>
  );
}
