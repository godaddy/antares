import { OverflowExample } from './overflow.tsx';

/**
 * Fixture for hosts without a global `border-box` reset: steps that fit must not scroll.
 * @ignore
 */
export function ContentBoxHostExample() {
  return (
    <div className="content-box-host">
      <style>{`:where(.content-box-host, .content-box-host *) { box-sizing: content-box; }`}</style>
      <OverflowExample maxWidth="1200px" />
    </div>
  );
}
