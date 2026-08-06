import { describe, expect, it } from 'vitest';
import { compileMarkdownToComponent, renderMarkdownToReact, renderMarkdownToHtml } from './index.js';

describe('smoke', () => {
  it('works', () => {
    expect(1 + 1).toBe(2);
  });
});

describe('renderMarkdownToHtml', () => {
  it('renders a simple paragraph', async () => {
    const html = await renderMarkdownToHtml('Hello, world!');
    expect(html).toContain('Hello, world!');
    expect(html).toContain('<p>');
  });

  it('renders headings with slug ids', async () => {
    const html = await renderMarkdownToHtml('# My Heading');
    expect(html).toContain('id="my-heading"');
    expect(html).toContain('My Heading');
  });

  it('renders bold and italic text', async () => {
    const html = await renderMarkdownToHtml('**bold** and _italic_');
    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('<em>italic</em>');
  });

  it('renders GFM tables', async () => {
    const md = `
| Name  | Age |
|-------|-----|
| Alice | 30  |
| Bob   | 25  |
`.trim();
    const html = await renderMarkdownToHtml(md);
    expect(html).toContain('<table>');
    expect(html).toContain('Alice');
    expect(html).toContain('Bob');
  });

  it('renders GFM task lists', async () => {
    const md = `
- [x] Done
- [ ] Todo
`.trim();
    const html = await renderMarkdownToHtml(md);
    expect(html).toContain('checked');
    expect(html).toContain('Done');
    expect(html).toContain('Todo');
  });

  it('renders code blocks', async () => {
    const html = await renderMarkdownToHtml('```js\nconsole.log("hi")\n```');
    expect(html).toContain('<code class="language-js">');
    expect(html).toContain('console.log');
  });

  it('renders inline code', async () => {
    const html = await renderMarkdownToHtml('Use `npm install` to install.');
    expect(html).toContain('<code>npm install</code>');
  });

  it('renders links', async () => {
    const html = await renderMarkdownToHtml('[GitHub](https://github.com)');
    expect(html).toContain('href="https://github.com"');
    expect(html).toContain('GitHub');
  });

  it('renders an empty string without throwing', async () => {
    const html = await renderMarkdownToHtml('');
    expect(typeof html).toBe('string');
  });

  it('renders MDX JSX expression', async () => {
    const html = await renderMarkdownToHtml('Result: {1 + 2}');
    expect(html).toContain('3');
  });
});

describe('compileMarkdownToComponent', () => {
  it('returns a function (React component)', async () => {
    const Component = await compileMarkdownToComponent('# Hello');
    expect(typeof Component).toBe('function');
  });
});

describe('renderMarkdownToReact', () => {
  it('returns a React element', async () => {
    const element = await renderMarkdownToReact('Hello');
    expect(element).not.toBeNull();
    expect(typeof element).toBe('object');
  });
});
