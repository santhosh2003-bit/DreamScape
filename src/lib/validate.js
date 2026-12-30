export const isName = (v) => v.trim().length >= 2;
export const isPhone = (v) => v.replace(/\D/g, '').length >= 10;
export const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v);

/**
 * Marks invalid fields of a form, focuses the first one and returns whether the form is valid.
 * `rules` maps field names to a validator.
 */
export function validateForm(form, rules) {
  const bad = [];
  for (const [name, rule] of Object.entries(rules)) {
    const input = form.elements[name];
    const ok = rule(input.value);
    input.classList.toggle('invalid', !ok);
    if (!ok) bad.push(input);
  }
  bad[0]?.focus();
  return bad.length === 0;
}
