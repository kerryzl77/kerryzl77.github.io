// Keep this outside the Quarto HTML so production compression cannot
// collapse JavaScript line breaks. Copy only the code, without the button.
(function () {
  const clipboard = new ClipboardJS('#quarto-document-content .code-copy-button', {
    text(button) {
      return button.closest('pre').querySelector('code').textContent;
    }
  });

  const resets = new WeakMap();
  clipboard.on('success', function (event) {
    event.clearSelection();
    const button = event.trigger;
    button.classList.add('code-copy-button-checked');
    clearTimeout(resets.get(button));
    resets.set(button, setTimeout(function () {
      button.classList.remove('code-copy-button-checked');
      resets.delete(button);
    }, 1000));
  });
})();
