import katex from 'katex';

const DISPLAY_RE = /\\\[([\s\S]+?)\\\]/g;
const INLINE_RE  = /\\\((.+?)\\\)/g;

export function renderKatex(html) {
  // display math
  html = html.replace(DISPLAY_RE, (_, expr) =>
    katex.renderToString(expr, {
      displayMode: true,
      throwOnError: false,
      output: 'mathml',
    })
  );

  // inline math
  html = html.replace(INLINE_RE, (_, expr) =>
    katex.renderToString(expr, {
      displayMode: false,
      throwOnError: false,
      output: 'mathml',
    })
  );

  return html;
}
