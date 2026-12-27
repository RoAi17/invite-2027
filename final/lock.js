/* Opens the encrypted details with the password, then starts the invitation. */
(function () {
  const P = {"rounds": 600000, "salt": "D0hzlTLUd8GFh5GaCowjig==", "iv": "k6mf6Qm6c7Zr21uL", "data": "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"};
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const form = document.getElementById('lock'), input = document.getElementById('pw'), msg = document.getElementById('lockMsg');
  const run = props => new Promise((ok, fail) => {
    const s = document.createElement('script');
    Object.assign(s, props, { onload: ok, onerror: fail });
    document.body.append(s);
  });
  async function unlock(password) {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(P.salt), iterations: P.rounds },
      base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(P.iv) }, key, bytes(P.data));
    const url = URL.createObjectURL(new Blob([plain], { type: 'text/javascript' }));
    await run({ src: url });
    URL.revokeObjectURL(url);
    await run({ src: 'app.js' });
    form.remove();
  }
  form.addEventListener('submit', async e => {
    e.preventDefault();
    msg.textContent = 'Opening…';
    try { await unlock(input.value.trim()); }
    catch (err) { msg.textContent = 'That password did not work. / पासवर्ड सही नहीं है।'; input.select(); }
  });
})();
