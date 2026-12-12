/* Lightweight password gate for the public (static) version. */
(function () {
  const PASSWORD = 'math2026';
  const gate = document.getElementById('gate');
  const pass = document.getElementById('gatePass');
  const btn = document.getElementById('gateBtn');
  const error = document.getElementById('gateError');

  function unlock() {
    if (pass.value === PASSWORD) {
      sessionStorage.setItem('csca_auth', '1');
      gate.style.display = 'none';
    } else {
      error.textContent = 'Wrong password. Try again.';
      pass.value = '';
      pass.focus();
    }
  }

  if (sessionStorage.getItem('csca_auth') === '1') {
    gate.style.display = 'none';
  } else {
    btn.addEventListener('click', unlock);
    pass.addEventListener('keydown', e => { if (e.key === 'Enter') unlock(); });
    pass.focus();
  }
})();
