/* Shared zoom protection for both game modes. Keep scrolling and ordinary taps intact. */
(() => {
  const prevent = event => {
    if (event.cancelable) event.preventDefault();
  };
  const options = {capture:true, passive:false};
  for (const type of ['gesturestart','gesturechange','gestureend']) {
    window.addEventListener(type, prevent, options);
  }
  for (const type of ['touchstart','touchmove']) {
    window.addEventListener(type, event => {
      if (event.touches.length > 1) prevent(event);
    }, options);
  }
  window.addEventListener('dblclick', event => {
    const target = event.composedPath()[0];
    if (!target?.matches?.('input, textarea, [contenteditable="true"]')) prevent(event);
  }, options);
  window.addEventListener('wheel', event => {
    if (event.ctrlKey) prevent(event);
  }, options);
})();
