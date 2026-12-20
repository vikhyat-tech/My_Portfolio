const copyEmail = document.getElementById('copyEmail');
const copyStatus = document.getElementById('copyStatus');
const emailText = document.getElementById('emailText');

copyEmail?.addEventListener('click', async () => {
  const email = emailText.textContent.trim();
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(email);
      copied = true;
    }
  } catch {}

  if (!copied) {
    const field = document.createElement('textarea');
    field.value = email;
    field.setAttribute('readonly', '');
    field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.append(field);
    field.select();
    try { copied = document.execCommand('copy'); } catch {}
    field.remove();
    copyEmail.focus();
  }

  if (copied) {
    copyStatus.textContent = 'Email copied.';
  } else {
    const range = document.createRange();
    range.selectNodeContents(emailText);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    copyStatus.textContent = 'Email selected. Press Ctrl+C or ⌘C to copy.';
  }
});
