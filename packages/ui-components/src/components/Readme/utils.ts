import DOMPurify from 'dompurify';
import common from 'highlight.js/lib/common';
import { Marked } from 'marked';

export function parseReadme(readme: string, hljs = common) {
  let needsLanguages = false;
  const marked = new Marked({
    walkTokens(token) {
      if (token.type !== 'code' || !token.lang) {
        return;
      }
      const language = token.lang.split(/\s+/, 1)[0];
      if (!hljs.getLanguage(language)) {
        needsLanguages = true;
        return;
      }
      token.text = hljs.highlight(token.text, { language }).value;
      token.escaped = true;
    },
  });
  const html = DOMPurify.sanitize(marked.parse(readme, { async: false }));
  return { html, needsLanguages };
}
