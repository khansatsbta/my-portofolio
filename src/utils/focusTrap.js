export function trapFocus(container, onClose) {
  if (!container) return () => {};

  const previousActive = document.activeElement;
  const focusableSelector =
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const getFocusable = () => Array.from(container.querySelectorAll(focusableSelector));

  const focusable = getFocusable();
  if (focusable.length > 0) {
    focusable[0].focus();
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (onClose) onClose();
      return;
    }

    if (e.key !== 'Tab') return;

    const currentFocusable = getFocusable();
    if (currentFocusable.length === 0) return;

    const first = currentFocusable[0];
    const last = currentFocusable[currentFocusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  container.addEventListener('keydown', handleKeyDown);

  return () => {
    container.removeEventListener('keydown', handleKeyDown);
    if (previousActive instanceof HTMLElement && previousActive.isConnected) {
      previousActive.focus();
    }
  };
}
