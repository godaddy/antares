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
  /** Column heading. */
  title: string;

  /** What the option does. */
  detail: string;

  /** Class for the positioned popover panel. */
  className?: string;

  /** Whether the popover measures and anchors to the field frame instead of the button. */
  usesFrame?: boolean;
}

const SELECT_OPTIONS: WidthOption[] = [
  { title: 'A. Content width', detail: 'As today. As wide as the longest option, anchored to the button.' },
  {
    title: 'B. At least the field frame',
    detail: 'Min width is the field frame. Long options still widen it.',
    className: styles.selectMin,
    usesFrame: true
  },
  {
    title: 'C. Exactly the field frame',
    detail: 'Always the field frame width. Long options truncate.',
    className: styles.selectExact,
    usesFrame: true
  }
];

const MENU_OPTIONS: WidthOption[] = [
  { title: 'A. Content width', detail: 'As today. As wide as the longest item, never under 186px.' },
  {
    title: 'B. At least the trigger',
    detail: 'Min width is the larger of 186px and the trigger.',
    className: styles.menuMin
  },
  {
    title: 'C. Exactly the trigger',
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
}

interface ComparisonProps {
  options: WidthOption[];
  cases: ComparisonCase[];

  /** How each case sits in its column: `stretch` fills it, `start` keeps its own width. */
  alignItems?: 'stretch' | 'start';
}

/** Every case in a row, one column per width option. Columns stack when the viewport is narrow. */
function Comparison({ options, cases, alignItems = 'stretch' }: ComparisonProps) {
  return (
    <Flex direction="column" gap="xl" padding="md">
      {cases.map(function renderCase(item) {
        return (
          <Flex key={item.title} direction="column" gap="md">
            <Heading level={2}>{item.title}</Heading>
            <Grid columns="repeat(auto-fit, minmax(240px, 1fr))" gap="lg" alignItems="start">
              {options.map(function renderOption(option) {
                return (
                  <Flex key={option.title} direction="column" gap="sm" alignItems={alignItems}>
                    <Heading level={3}>{option.title}</Heading>
                    <Text>{option.detail}</Text>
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
  { title: 'Plain trigger', render: PlainTrigger },
  { title: 'Trigger and Clear button in a Group', render: TriggerInGroup },
  { title: 'Control Select in a phone field', render: PhoneField },
  { title: 'Long options', render: LongOptions }
];

const MENU_CASES: ComparisonCase[] = [
  { title: 'Icon-button trigger', render: IconButtonTrigger },
  { title: 'Wide trigger', render: WideTrigger }
];

function SelectWidths() {
  return <Comparison options={SELECT_OPTIONS} cases={SELECT_CASES} />;
}

function MenuWidths() {
  return <Comparison options={MENU_OPTIONS} cases={MENU_CASES} alignItems="start" />;
}

export const SelectPopover = getStory(SelectWidths);

export const SelectPopoverNarrowViewport = getStory(SelectWidths, {
  globals: { viewport: { value: 'mobile1', isRotated: false } }
});

export const MenuPopover = getStory(MenuWidths);
