/**
 * Demo forms: browser validation + a success state. Nothing is sent anywhere (portfolio project).
 * Markup contract:
 *   <form data-demo-form novalidate> … fields … <p data-form-error hidden></p> </form>
 *   <div data-form-success hidden tabindex="-1"> … </div>  (next to the form, inside the same [data-form-wrap])
 * Radio groups that must be chosen: <fieldset data-required-group="name"> with radios named "name".
 */

const markInvalid = (el: Element, invalid: boolean) => {
  if (invalid) el.setAttribute('aria-invalid', 'true');
  else el.removeAttribute('aria-invalid');
};

export function initDemoForm(form: HTMLFormElement, onSuccess?: (data: FormData) => void) {
  const wrap = form.closest('[data-form-wrap]') ?? form.parentElement!;
  const success = wrap.querySelector<HTMLElement>('[data-form-success]');
  const error = form.querySelector<HTMLElement>('[data-form-error]');

  // Clear the invalid state as soon as the user fixes a field
  form.addEventListener('input', (e) => {
    const t = e.target as HTMLInputElement;
    if (t.checkValidity?.()) markInvalid(t, false);
    const group = t.closest('[data-required-group]');
    if (group && t.checked) markInvalid(group, false);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const invalid: HTMLElement[] = [];

    form.querySelectorAll<HTMLFieldSetElement>('[data-required-group]').forEach((group) => {
      const name = group.dataset.requiredGroup!;
      const chosen = form.querySelector(`input[name="${name}"]:checked`);
      markInvalid(group, !chosen);
      if (!chosen) invalid.push(group);
    });

    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input:not([type=radio]), select, textarea').forEach((field) => {
      const ok = field.checkValidity();
      markInvalid(field, !ok);
      if (!ok) invalid.push(field);
    });

    if (invalid.length) {
      if (error) {
        error.hidden = false;
        error.textContent = `Please check ${invalid.length === 1 ? 'the highlighted field' : `the ${invalid.length} highlighted fields`}.`;
      }
      const first = invalid[0];
      const focusable = first.matches('fieldset') ? first.querySelector<HTMLElement>('input') : first;
      first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      focusable?.focus({ preventScroll: true });
      return;
    }

    if (error) error.hidden = true;
    const data = new FormData(form);
    onSuccess?.(data);
    form.hidden = true;
    if (success) {
      success.hidden = false;
      success.scrollIntoView({ behavior: 'smooth', block: 'start' });
      success.focus({ preventScroll: true });
    }
  });

  // "Book again" / "Send another" buttons inside the success panel
  success?.querySelectorAll<HTMLElement>('[data-form-reset]').forEach((btn) =>
    btn.addEventListener('click', () => {
      form.reset();
      form.dispatchEvent(new Event('change', { bubbles: true }));
      success.hidden = true;
      form.hidden = false;
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }),
  );
}
