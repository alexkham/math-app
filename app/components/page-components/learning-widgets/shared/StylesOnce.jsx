// StylesOnce.jsx
// Prints a widget's styles once per page, in <head>.
// next/head keeps one tag per `key`, so ten FactWidgets on a page share one style block.
// Added in this project (not part of the original pack).

import React from 'react';
import Head from 'next/head';

const StylesOnce = ({ id, css }) => (
  <Head>
    <style key={id} data-widget-styles={id} dangerouslySetInnerHTML={{ __html: css }} />
  </Head>
);

export default StylesOnce;
