'use client';
import {
  Button,
  Flex,
  Grid,
  Group,
  Heading,
  Icon,
  Input,
  Label,
  Menu,
  MenuItem,
  MenuTrigger,
  Popover,
  Select,
  SelectItem,
  SelectOptions,
  Text,
  TextField
} from '@godaddy/antares';
import { getMeta, getStory } from '@bento/storybook-addon-helpers';
import { useRef, type ReactNode } from 'react';
import styles from './index.module.css';

export default getMeta({ title: 'prototypes/Popover width' });

interface WidthOption {
  /** Letter that tags the option in every case. */
  id: 'A' | 'B' | 'C';

  /** Short name. */
  title: string;

  /** What the option does. */
  detail: string;

  /** Class for the positioned popover panel. */
  className?: string;

  /** Whether the popover measures and anchors to the field frame instead of the button. */
  usesFrame?: boolean;
}

const SELECT_OPTIONS: WidthOption[] = [
  { id: 'A', title: 'Content width', detail: 'Today. As wide as the longest option.' },
  {
    id: 'B',
    title: 'At least the field',
    detail: 'At least 186px and never narrower than the field. Long options widen it.',
    className: styles.selectMin,
    usesFrame: true
  },
  {
    id: 'C',
    title: 'Exactly the field',
    detail: 'Always the field width. Long options truncate.',
    className: styles.selectExact,
    usesFrame: true
  }
];

const MENU_OPTIONS: WidthOption[] = [
  { id: 'A', title: 'Content width', detail: 'Today. As wide as the longest item, at least 186px.' },
  {
    id: 'B',
    title: 'At least the trigger',
    detail: 'At least 186px and never narrower than the trigger.',
    className: styles.menuMin
  },
  {
    id: 'C',
    title: 'Exactly the trigger',
    detail: 'Always the trigger width, even under 186px.',
    className: styles.menuExact
  }
];

interface CaseProps {
  option: WidthOption;
}

interface OptionProps {
  id: string;
  children: string;
}

function Option({ id, children }: OptionProps) {
  return (
    <SelectItem id={id} textValue={children}>
      <span className={styles.optionLabel}>{children}</span>
    </SelectItem>
  );
}

function shortOptions() {
  return [
    <Option key="espresso" id="espresso">
      Espresso
    </Option>,
    <Option key="latte" id="latte">
      Latte
    </Option>,
    <Option key="mocha" id="mocha">
      Mocha
    </Option>
  ];
}

function PlainTrigger({ option }: CaseProps) {
  return (
    <Select placeholder="Pick a drink">
      <Label>Coffee</Label>
      <Button slot="trigger" />
      <SelectOptions popoverProps={{ containerProps: { className: option.className } }}>{shortOptions()}</SelectOptions>
    </Select>
  );
}

function TriggerInGroup({ option }: CaseProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  return (
    <Select placeholder="Pick a drink" defaultValue="latte">
      <Label>Coffee</Label>
      <Group ref={frameRef}>
        <Button slot="trigger" />
        <Button slot="control">Clear</Button>
      </Group>
      <SelectOptions
        popoverProps={{
          triggerRef: option.usesFrame ? frameRef : undefined,
          containerProps: { className: option.className }
        }}
      >
        {shortOptions()}
      </SelectOptions>
    </Select>
  );
}

function PhoneField({ option }: CaseProps) {
  const frameRef = useRef<HTMLDivElement>(null);

  return (
    <TextField autoComplete="tel-national" inputMode="tel" type="tel">
      <Label>Phone number</Label>
      <Group ref={frameRef}>
        <Select aria-label="Country code" defaultValue="us" variant="control">
          <Button slot="trigger" />
          <SelectOptions
            popoverProps={{
              triggerRef: option.usesFrame ? frameRef : undefined,
              containerProps: { className: option.className }
            }}
          >
            <Option id="us">US +1</Option>
            <Option id="mx">MX +52</Option>
            <Option id="gb">GB +44</Option>
          </SelectOptions>
        </Select>
        <Input placeholder="555-555-5555" />
      </Group>
    </TextField>
  );
}

function LongOptions({ option }: CaseProps) {
  return (
    <Select placeholder="Pick a roast">
      <Label>Roast</Label>
      <Button slot="trigger" />
      <SelectOptions popoverProps={{ containerProps: { className: option.className } }}>
        <Option id="house">House blend</Option>
        <Option id="ethiopia">Single-origin Ethiopia Yirgacheffe, washed, light roast for pour-over</Option>
        <Option id="colombia">Colombia Huila decaf, medium roast, swiss water process</Option>
      </SelectOptions>
    </Select>
  );
}

function IconButtonTrigger({ option }: CaseProps) {
  return (
    <MenuTrigger>
      <Button variant="minimal" aria-label="More options">
        <Icon icon="ellipsis" />
      </Button>
      <Popover aria-label="Menu" containerProps={{ className: option.className }}>
        <Menu aria-label="More options">
          <MenuItem id="edit">Edit</MenuItem>
          <MenuItem id="duplicate">Duplicate</MenuItem>
          <MenuItem id="delete">Delete</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}

function WideTrigger({ option }: CaseProps) {
  return (
    <MenuTrigger>
      <Button variant="secondary">Download, share, or export this report</Button>
      <Popover aria-label="Menu" containerProps={{ className: option.className }}>
        <Menu aria-label="Report actions">
          <MenuItem id="pdf">PDF</MenuItem>
          <MenuItem id="csv">CSV</MenuItem>
          <MenuItem id="link">Copy link</MenuItem>
        </Menu>
      </Popover>
    </MenuTrigger>
  );
}

interface ComparisonCase {
  title: string;
  render: (props: CaseProps) => ReactNode;

  /** `content` keeps the case's own width, `field` gives it a typical form field width. */
  width?: 'content' | 'field';
}

interface ComparisonProps {
  options: WidthOption[];
  cases: ComparisonCase[];
}

const COLUMNS = 'repeat(auto-fit, minmax(240px, 1fr))';

/**
 * The options are described once at the top, and each case shows one column per option. A letter
 * tags each column once they wrap and stop lining up with the description.
 */
function Comparison({ options, cases }: ComparisonProps) {
  return (
    <Flex direction="column" gap="xl" padding="md" className={styles.comparison}>
      <Grid columns={COLUMNS} gap="lg">
        {options.map(function renderLegend(option) {
          return (
            <Flex key={option.id} direction="column" gap="xs">
              <Heading level={2}>
                {option.id}. {option.title}
              </Heading>
              <Text>{option.detail}</Text>
            </Flex>
          );
        })}
      </Grid>
      {cases.map(function renderCase(item) {
        return (
          <Flex key={item.title} direction="column" gap="md">
            <Heading level={3}>{item.title}</Heading>
            <Grid columns={COLUMNS} gap="lg" alignItems="start">
              {options.map(function renderOption(option) {
                const isContent = item.width === 'content';

                return (
                  <Flex
                    key={option.id}
                    direction="column"
                    gap="xs"
                    alignItems={isContent ? 'start' : 'stretch'}
                    className={isContent ? undefined : styles.field}
                  >
                    <Text size="sm" className={styles.tag}>
                      {option.id}
                    </Text>
                    <item.render option={option} />
                  </Flex>
                );
              })}
            </Grid>
          </Flex>
        );
      })}
    </Flex>
  );
}

const SELECT_CASES: ComparisonCase[] = [
  { title: 'Plain trigger', render: PlainTrigger, width: 'content' },
  { title: 'Trigger and Clear button in a Group', render: TriggerInGroup },
  { title: 'Control Select in a phone field', render: PhoneField },
  { title: 'Long options', render: LongOptions }
];

const MENU_CASES: ComparisonCase[] = [
  { title: 'Icon-button trigger', render: IconButtonTrigger, width: 'content' },
  { title: 'Wide trigger', render: WideTrigger, width: 'content' }
];

function SelectWidths() {
  return <Comparison options={SELECT_OPTIONS} cases={SELECT_CASES} />;
}

function MenuWidths() {
  return <Comparison options={MENU_OPTIONS} cases={MENU_CASES} />;
}

export const SelectPopover = getStory(SelectWidths);

export const SelectPopoverNarrowViewport = getStory(SelectWidths, {
  globals: { viewport: { value: 'mobile1', isRotated: false } }
});

export const MenuPopover = getStory(MenuWidths);
