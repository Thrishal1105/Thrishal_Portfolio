import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { ROUTE_LIST, buildStructuredData, OG_IMAGE_URL } from './seo';
import type { SectionId } from './types';

export { ROUTE_LIST, buildStructuredData, OG_IMAGE_URL };

export function render(section: SectionId): string {
  return renderToString(<App initialSection={section} />);
}
