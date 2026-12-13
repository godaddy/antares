import { Button, Flex, Icon, MetricsLockup, Text, Tooltip, TooltipTrigger } from '@godaddy/antares';

type Trend = 'positive' | 'negative' | 'neutral';

const TREND_ICON: Record<Trend, string> = {
  positive: 'arrow-up',
  negative: 'arrow-down',
  neutral: 'minus'
};

export interface PlaygroundExampleProps {
  title?: string;
  titleInfo?: string;
  value?: string | number;
  description?: string;
  compact?: boolean;
  trend?: Trend;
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
          {trend && <Icon slot={trend} icon={TREND_ICON[trend]} />}
          <Text slot="description">{description}</Text>
        </Flex>
      )}
    </>
  );

  return (
    <MetricsLockup>
      {title && (
        <Flex alignItems="center" gap="sm">
          <Text slot="title">{title}</Text>
          {titleInfo && (
            <TooltipTrigger slot="info">
              <Button slot="info" aria-label="More information">
                <Icon icon="information" />
              </Button>
              <Tooltip>{titleInfo}</Tooltip>
            </TooltipTrigger>
          )}
        </Flex>
      )}
      {compact ? (
        <Flex alignItems="center" gap="sm">
          {metric}
        </Flex>
      ) : (
        metric
      )}
    </MetricsLockup>
  );
}
