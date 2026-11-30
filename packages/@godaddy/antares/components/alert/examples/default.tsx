import { Alert, Icon, Content, Heading, Text, type AlertProps } from '@godaddy/antares';

/**
 * Compose the indicator, title, and message as separate regions.
 * @order 1
 */
export function DefaultExample(props: Partial<AlertProps> = {}) {
  return (
    <Alert emphasis="info" {...props}>
      <Icon slot="indicator" icon="information" />
      <Heading slot="title">Your domain is ready</Heading>
      <Content>
        <Text>You can now start building your website.</Text>
      </Content>
    </Alert>
  );
}
