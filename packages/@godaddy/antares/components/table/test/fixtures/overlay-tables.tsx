import { useRef, useState, type ReactNode, type RefObject } from 'react';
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
import { DocumentScrollExample } from '../../examples/document-scroll';

export function OverlaidFooterFixture({
  children
}: {
  children: (footerRef: RefObject<HTMLElement | null>) => ReactNode;
}) {
  const footer = useRef<HTMLDivElement>(null);
  const [tall, setTall] = useState(false);
  return (
    <ModalTrigger>
      <Button>Review with overlaid actions</Button>
      <Modal style={{ inlineSize: 'min(90vw, 26rem)' }}>
        <Heading slot="title">Review accounts</Heading>
        <CloseButton />
        <Content>
          <div style={{ position: 'relative' }}>
            <div style={{ blockSize: '16rem', overflowY: 'auto', paddingBlockEnd: tall ? '6rem' : '3rem' }}>
              {children(footer)}
            </div>
            <div
              ref={footer}
              style={{
                position: 'absolute',
                insetInline: 0,
                insetBlockEnd: 0,
                zIndex: 1,
                background: 'var(--color-surface-background-base, Canvas)',
                minBlockSize: tall ? '6rem' : '3rem'
              }}
            >
              <ButtonGroup>
                <Button onPress={() => setTall((value) => !value)}>Resize footer</Button>
                <Button slot="close">Finish review</Button>
              </ButtonGroup>
              {tall && <p>Review access and billing changes before continuing.</p>}
            </div>
          </div>
        </Content>
      </Modal>
    </ModalTrigger>
  );
}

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
      <OverlaidFooterFixture>
        {(footerRef) => <DocumentScrollExample footerRef={footerRef} actions />}
      </OverlaidFooterFixture>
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
            <DocumentScrollExample />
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
        <Tooltip>{summary}</Tooltip>
      </TooltipTrigger>
    </ButtonGroup>
  );
}
