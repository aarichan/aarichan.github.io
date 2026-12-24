import { readFileSync, writeFileSync } from 'node:fs';
import { renderToString } from 'react-dom/server';
import App from './src/App';

const file = 'build/index.html';
const html = readFileSync(file, 'utf8');
const placeholder = '<div id="root"></div>';
if (!html.includes(placeholder)) {
  throw new Error('Expected an empty React root in the production HTML');
}
const markup = renderToString(<App />);
writeFileSync(file, html.replace(placeholder, () => `<div id="root">${markup}</div>`));
