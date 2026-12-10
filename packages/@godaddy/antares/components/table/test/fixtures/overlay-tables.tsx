import { useState } from 'react';
import {
  Button,
  ButtonGroup,
  CloseButton,
  Content,
  Drawer,
  Heading,
  Modal,
  ModalTrigger,
  Popover,
  PopoverTrigger,
  Tooltip,
  TooltipTrigger
} from '@godaddy/antares';
import styles from '../../src/table.module.css';
import { DocumentScrollExample } from '../../examples/document-scroll.tsx';
import { OverlaidFooterExample } from '../../examples/overlaid-footer.tsx';

/**
 * Exercise the scroll owner, fixed actions and passive tables in smaller surfaces.
 * This fixture is also available in the inspector.
 */
export function OverlaysExample() {
  const [sheetOpen, setSheetOpen] = useState(false);
  const summary = (
    <table className={styles.table} data-size="sm" aria-label="Plan prices">
      <thead>
        <tr>
          <th scope="col">Plan</th>
          <th scope="col">Monthly</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Basic</th>
          <td>$5</td>
        </tr>
        <tr>
          <th scope="row">Plus</th>
          <td>$8</td>
        </tr>
      </tbody>
    </table>
  );
  return (
    <ButtonGroup>
      <OverlaidFooterExample />
      <Button onPress={() => setSheetOpen(true)}>Open plans sheet</Button>
      <Drawer placement="bottom" isOpen={sheetOpen} onOpenChange={setSheetOpen}>
        <Heading slot="title">Plans sheet</Heading>
        <CloseButton />
        <Content>{summary}</Content>
      </Drawer>
      <ModalTrigger>
        <Button>Review renewals</Button>
        <Modal>
          <Heading slot="title">Monthly renewals</Heading>
          <CloseButton />
          <Content>
            <DocumentScrollExample showReportEnd={false} />
          </Content>
          <ButtonGroup>
            <Button slot="close">Done</Button>
          </ButtonGroup>
        </Modal>
      </ModalTrigger>
      <PopoverTrigger>
        <Button>Compare plans</Button>
        <Popover aria-label="Plan comparison">
          <Content>{summary}</Content>
        </Popover>
      </PopoverTrigger>
      <TooltipTrigger>
        <Button>Price reference</Button>
        <Tooltip>Basic starts at $5 per month.</Tooltip>
      </TooltipTrigger>
    </ButtonGroup>
  );
}
