/** Watches the surrounding page flow when the browser cannot report layout shifts. */
function watchPageFlow(port: HTMLElement, onReflow: () => void) {
  const { body } = port.ownerDocument;
  const layoutAttributes = ['class', 'style', 'hidden'];
  const resize = new ResizeObserver(onReflow);
  const mutation = new MutationObserver(function onFlowMutation(records) {
    if (records.some(({ type }) => type === 'childList')) observeFlow();
    onReflow();
  });

  function observeFlow() {
    resize.disconnect();
    mutation.disconnect();
    for (let child: Element = port; child !== body && child.parentElement; child = child.parentElement) {
      const parent = child.parentElement;
      mutation.observe(parent, { childList: true, attributeFilter: layoutAttributes });
      if (parent !== body) resize.observe(parent, { box: 'border-box' });

      // Earlier siblings can push the scrollport down even when its own size stays fixed.
      for (let sibling = child.previousElementSibling; sibling; sibling = sibling.previousElementSibling) {
        resize.observe(sibling, { box: 'border-box' });
        mutation.observe(sibling, { attributeFilter: layoutAttributes });
      }
    }
  }

  observeFlow();
  return function stopObservingFlow() {
    resize.disconnect();
    mutation.disconnect();
  };
}

const pageFlowObservers = new WeakMap<HTMLElement, { listeners: Set<() => void>; disconnect: () => void }>();

/** Shares one fallback observer per scrollport until its last consumer unsubscribes. */
export function observePageFlowReflow(port: HTMLElement, onReflow: () => void) {
  let observation = pageFlowObservers.get(port);
  if (!observation) {
    const listeners = new Set<() => void>();
    const disconnect = watchPageFlow(port, function notifyReflow() {
      for (const listener of listeners) listener();
    });
    observation = { listeners, disconnect };
    pageFlowObservers.set(port, observation);
  }

  const { listeners, disconnect } = observation;
  listeners.add(onReflow);
  return function unsubscribeFromReflow() {
    if (listeners.delete(onReflow) && listeners.size === 0) {
      disconnect();
      pageFlowObservers.delete(port);
    }
  };
}
