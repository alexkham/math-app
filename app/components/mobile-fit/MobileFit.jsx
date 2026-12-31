import React from 'react';

/* Keeps a wide interactive tool from widening the whole page on a phone.
   On screens up to 700 px the tool scrolls sideways inside its own box, and the
   page itself stays as wide as the screen. On wider screens it changes nothing.
   Added 2026-12-31 after a 390 px check of the tool pages. */
export default function MobileFit({ children }) {
  return (
    <>
      <style>{'@media (max-width: 700px){.lmc-mobile-fit{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}}'}</style>
      <div className="lmc-mobile-fit">{children}</div>
    </>
  );
}
