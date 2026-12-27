/* Opens the encrypted details with the password, then starts the invitation. */
(function () {
  const P = {"rounds": 600000, "salt": "5EzKNcFmUZUSNUVT6Ri8vw==", "iv": "GCOmfJzN2qi6OZi8", "data": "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"};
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
