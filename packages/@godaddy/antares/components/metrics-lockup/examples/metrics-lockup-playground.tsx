import {
  Flex,
  Group,
  Header,
  MetricsLockup,
  MetricsLockupInfo,
  MetricsLockupTrend,
  Text,
  type MetricsLockupProps,
  type MetricsLockupTrendProps
} from '@godaddy/antares';

export interface PlaygroundExampleProps {
  title?: string;
  titleInfo?: string;
  value?: string | number;
  description?: string;
  compact?: MetricsLockupProps['compact'];
  trend?: MetricsLockupTrendProps['direction'];
}

export function PlaygroundExample({
  title = 'Total Revenue',
  titleInfo = 'Additional information about this metric.',
  value = '$1,234.56',
  description = 'vs. last month',
  compact = false,
  trend
}: PlaygroundExampleProps) {
  const metric = (
    <>
      {value !== '' && <Text slot="value">{value}</Text>}
      {description && (
        <Flex alignItems="center" gap="sm">
          {trend && <MetricsLockupTrend direction={trend} />}
          <Text slot="description">{description}</Text>
        </Flex>
      )}
    </>
  );

  return (
    <MetricsLockup compact={compact}>
      {title && (
        <Header>
          <Text slot="title">{title}</Text>
          {titleInfo && <MetricsLockupInfo>{titleInfo}</MetricsLockupInfo>}
        </Header>
      )}
      {compact && (value !== '' || description) ? <Group>{metric}</Group> : metric}
    </MetricsLockup>
  );
}
