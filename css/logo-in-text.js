/* eye+ logo inside text: wraps the word "eye+" so the CSS can draw the logo. The real word stays for Google and screen readers. */
(function () {
  if (window.__eyeplusWord) return;
  window.__eyeplusWord = true;
  var word = /(\+eye|eye\+)/i;
  var html = '#more-content, .content-entry';
  function wrap(node) {
    var box = node.parentElement;
    if (!box || box.closest('.eyeplus-word, .sr-only, script, style, noscript, textarea, option, svg, [contenteditable]')) return;
    if (box.childNodes.length > 1 && !box.closest(html)) return;
    var out = document.createDocumentFragment();
    node.data.split(word).forEach(function (part) {
      if (!part) return;
      if (/^(\+eye|eye\+)$/i.test(part)) {
        var span = document.createElement('span');
        span.className = 'eyeplus-word';
        span.textContent = part;
        out.appendChild(span);
      } else out.appendChild(document.createTextNode(part));
    });
    node.replaceWith(out);
  }
  function scan() {
    waiting = false;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), list = [], node;
    while ((node = walker.nextNode())) if (word.test(node.data)) list.push(node);
    list.forEach(wrap);
  }
  var waiting = false;
  function soon() { if (!waiting) { waiting = true; setTimeout(scan, 150); } }
  function start() {
    scan();
    new MutationObserver(soon).observe(document.body, { childList: true, characterData: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
