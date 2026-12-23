import { readdirSync } from 'fs';
import { join } from 'path';
import { render, screen } from '@testing-library/react';
import App from './App';

test('links the homepage portrait and gallery previews to their originals', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Aaric Han');
  const links = screen.getAllByRole('link', { name: /view at full resolution/i });
  const originals = readdirSync(join(process.cwd(), 'public/photos'))
    .filter(name => name.endsWith('.jpeg'))
    .map(name => '/photos/' + name);
  expect(links.map(link => link.getAttribute('href')).sort()).toEqual(originals.sort());
});
