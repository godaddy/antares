import { Tab, TabList, TabPanel, TabPanels, Tabs } from '@godaddy/antares';

/**
 * A tab wider than the strip still scrolls into view with the next control.
 * @ignore
 */
export function WideTabExample() {
  return (
    <Tabs style={{ width: '320px', maxWidth: '320px' }}>
      <TabList aria-label="Long labels">
        <Tab id="short">Short</Tab>
        <Tab id="long">A tab label long enough to be wider than the whole tab strip on its own</Tab>
      </TabList>
      <TabPanels>
        <TabPanel id="short">Short</TabPanel>
        <TabPanel id="long">Long</TabPanel>
      </TabPanels>
    </Tabs>
  );
}
