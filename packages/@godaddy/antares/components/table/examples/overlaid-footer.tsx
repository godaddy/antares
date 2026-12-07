import { useCallback, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { Button, ButtonGroup, CloseButton, Content, Heading, Modal, ModalTrigger } from '@godaddy/antares';
import { DocumentScrollExample } from './document-scroll.tsx';

export function OverlaidFooter({ children }: { children: (footerRef: RefObject<HTMLElement | null>) => ReactNode }) {
  const footer = useRef<HTMLDivElement | null>(null);
  const [footerElement, setFooterElement] = useState<HTMLDivElement | null>(null);
  const [footerHeight, setFooterHeight] = useState(0);
  const [tall, setTall] = useState(false);
  const connectFooter = useCallback(function connectFooter(element: HTMLDivElement | null) {
    footer.current = element;
    setFooterElement(element);
  }, []);

  useLayoutEffect(
    function observeFooterHeight() {
      if (!footerElement) return;
      function updateFooterHeight() {
        if (footerElement) setFooterHeight(footerElement.offsetHeight);
      }
      const observer = new ResizeObserver(updateFooterHeight);
      observer.observe(footerElement);
      updateFooterHeight();
      return () => observer.disconnect();
    },
    [footerElement]
  );

  return (
    <ModalTrigger>
      <Button>Review with overlaid actions</Button>
      <Modal style={{ inlineSize: 'min(90vw, 26rem)' }}>
        <Heading slot="title">Review accounts</Heading>
        <CloseButton />
        <Content>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                blockSize: '16rem',
                overflowY: 'auto',
                paddingBlockEnd: footerHeight,
                scrollPaddingBlockEnd: footerHeight
              }}
            >
              {children(footer)}
            </div>
            <div
              ref={connectFooter}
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
 * Keep the final row and horizontal scrollbar reachable under an overlaid action footer.
 * @title Table in a custom modal
 * @order 10
 */
export function OverlaidFooterExample() {
  return <OverlaidFooter>{(footerRef) => <DocumentScrollExample footerRef={footerRef} actions />}</OverlaidFooter>;
}
