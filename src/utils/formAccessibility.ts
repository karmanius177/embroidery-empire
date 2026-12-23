/**
 * Modern Web Guidance implementation:
 * Synchronizes native `:user-invalid` visual validation with `aria-invalid`,
 * dynamic `aria-describedby` error linking (via `data-error`), a polite live-region
 * announcer, and a WeakMap interaction fallback for older browsers.
 */

type FormControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function isFormControl(el: EventTarget | null): el is FormControl {
  return (
    el instanceof HTMLInputElement ||
    el instanceof HTMLSelectElement ||
    el instanceof HTMLTextAreaElement
  );
}

export function initAccessibleFormValidation(form: HTMLFormElement): () => void {
  const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
  const dirtyState = new WeakMap<FormControl, { hasInteracted: boolean; hasBlurred: boolean }>();
  const flagged = new WeakSet<FormControl>();
  const announced = new WeakSet<FormControl>();

  let announcer = document.getElementById('form-a11y-announcer');
  if (!announcer) {
    announcer = document.createElement('div');
    announcer.id = 'form-a11y-announcer';
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'sr-only';
    document.body.append(announcer);
  }

  let announceTimer: number | undefined;
  let announcedField: FormControl | null = null;

  const linkError = (el: FormControl, shown: boolean): void => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') ?? '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length > 0) {
      el.setAttribute('aria-describedby', ids.join(' '));
    } else {
      el.removeAttribute('aria-describedby');
    }
  };

  const spokenText = (node: HTMLElement): string => {
    const copy = node.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
      n.replaceWith(`${n.getAttribute('aria-label') ?? ''}: `);
    });
    return (copy.textContent ?? '').replace(/\s+/g, ' ').trim();
  };

  const announceError = (el: FormControl): void => {
    const errorId = el.dataset.error;
    if (!errorId || !announcer) return;
    const errorNode = document.getElementById(errorId);
    if (!errorNode) return;
    const firstLabel = el.labels?.[0];
    const labelPrefix = firstLabel ? `${spokenText(firstLabel)}: ` : '';
    window.clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = window.setTimeout(() => {
      if (announcer) {
        announcer.textContent = labelPrefix + spokenText(errorNode);
      }
    }, 500);
  };

  const syncAria = (el: FormControl, shouldAnnounce = false): void => {
    let invalid = false;
    if (supportsUserInvalid) {
      invalid = el.matches(':user-invalid');
    } else {
      const state = dirtyState.get(el);
      const committed = Boolean(state && state.hasInteracted && state.hasBlurred);
      invalid = committed && !el.validity.valid;
      el.classList.toggle('user-invalid-fallback', invalid);
      el.classList.toggle('user-valid-fallback', committed && el.validity.valid);
    }

    if (invalid) {
      if (shouldAnnounce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el && announcer) {
        window.clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  form.querySelectorAll('input, select, textarea').forEach((node) => {
    if (isFormControl(node)) {
      node.setAttribute('aria-invalid', 'false');
      syncAria(node, false);
    }
  });

  const onBlur = (e: Event): void => {
    if (!isFormControl(e.target)) return;
    if (!supportsUserInvalid) {
      const state = dirtyState.get(e.target) ?? { hasInteracted: false, hasBlurred: false };
      state.hasBlurred = true;
      dirtyState.set(e.target, state);
    }
    syncAria(e.target, true);
  };

  const onInput = (e: Event): void => {
    if (!isFormControl(e.target)) return;
    if (!supportsUserInvalid) {
      const state = dirtyState.get(e.target) ?? { hasInteracted: false, hasBlurred: false };
      state.hasInteracted = true;
      dirtyState.set(e.target, state);
    }
    if (e.target.hasAttribute('aria-invalid')) {
      syncAria(e.target, false);
    }
  };

  const onChange = (e: Event): void => {
    if (!isFormControl(e.target)) return;
    if (!supportsUserInvalid) {
      dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
    }
    syncAria(e.target, true);
  };

  const onInvalid = (e: Event): void => {
    if (!isFormControl(e.target)) return;
    if (!supportsUserInvalid) {
      dirtyState.set(e.target, { hasInteracted: true, hasBlurred: true });
    }
    announced.add(e.target);
    syncAria(e.target, false);
  };

  const onReset = (): void => {
    window.setTimeout(() => {
      form.querySelectorAll('input, select, textarea').forEach((node) => {
        if (isFormControl(node)) {
          dirtyState.delete(node);
          node.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncAria(node, false);
        }
      });
    }, 0);
  };

  form.addEventListener('blur', onBlur, true);
  form.addEventListener('input', onInput);
  form.addEventListener('change', onChange, true);
  form.addEventListener('invalid', onInvalid, true);
  form.addEventListener('reset', onReset, true);

  return () => {
    form.removeEventListener('blur', onBlur, true);
    form.removeEventListener('input', onInput);
    form.removeEventListener('change', onChange, true);
    form.removeEventListener('invalid', onInvalid, true);
    form.removeEventListener('reset', onReset, true);
  };
}
