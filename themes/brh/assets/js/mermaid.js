// Mermaid: load the renderer from the CDN only when the page has diagrams.
// A diagram's raw source stays readable in its <pre> and in the details block
// when the CDN is unreachable or when rendering fails.
(() => {
  const nodes = Array.from(document.querySelectorAll('pre[data-mermaid]'));
  if (!nodes.length) return;

  const markError = (node) => node.classList.add('mermaid-error');

  import('https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.esm.min.mjs')
    .then(({ default: mermaid }) => {
      mermaid.initialize({ startOnLoad: false, theme: 'dark' });
      // Render sequentially: Mermaid rewrites shared global state on each call.
      return nodes.reduce((chain, node, index) => chain.then(async () => {
        const source = node.textContent;
        if (!source.trim()) return;
        try {
          const { svg } = await mermaid.render(`brh-mermaid-${index}`, source);
          node.innerHTML = svg;
          node.classList.add('mermaid-rendered');
        } catch (error) {
          markError(node);
          console.error('Mermaid render failed', error);
        }
      }), Promise.resolve());
    })
    .catch((error) => {
      nodes.forEach(markError);
      console.error('Mermaid failed to load', error);
    });
})();
