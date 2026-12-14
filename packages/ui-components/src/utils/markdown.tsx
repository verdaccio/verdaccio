import Link from '@mui/material/Link';
import DOMPurify from 'dompurify';
import { Marked } from 'marked';
import React from 'react';

// Configuration and translations use plain Markdown. Raw HTML is text here,
// unlike package READMEs which support sanitized HTML and syntax highlighting.
const markdown = new Marked({
  gfm: false,
  renderer: {
    html({ text }) {
      return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    },
  },
});

function renderNode(node: Node, key: number): React.ReactNode {
  if (!(node instanceof Element)) {
    return node.textContent;
  }
  const children = node.hasChildNodes() ? Array.from(node.childNodes, renderNode) : undefined;
  const props = Object.fromEntries(Array.from(node.attributes, ({ name, value }) => [name, value]));
  if (node.localName === 'a') {
    return (
      <Link key={key} {...props} rel="noopener noreferrer" target="_blank">
        {children}
      </Link>
    );
  }
  return React.createElement(node.localName, { ...props, key }, children);
}

export function Markdown({ children }: { children: string }) {
  const fragment = DOMPurify.sanitize(markdown.parse(children, { async: false }), {
    RETURN_DOM_FRAGMENT: true,
    ALLOWED_TAGS: [
      'a',
      'blockquote',
      'br',
      'code',
      'em',
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'hr',
      'img',
      'li',
      'ol',
      'p',
      'pre',
      'strong',
      'ul',
    ],
    ALLOWED_ATTR: ['href', 'src', 'alt', 'title', 'start'],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
  });
  return fragment && Array.from(fragment.childNodes, renderNode);
}
