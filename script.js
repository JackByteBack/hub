/* =============================================
   TCET Unofficial Hub - Custom Scripts
   ============================================= */

/* --- Open Preorder Modal --- */
// Bug Fix #2: Added missing open handler
// Call openPreorderModal() from your preorder/order button
function openPreorderModal() {
  const modal = document.getElementById('preorder-modal');
  modal.style.display = 'flex'; // Bug Fix #1: must be 'flex' not 'block' for centering to work
}

/* --- Close Preorder Modal --- */
function closePreorderModal() {
  const modal = document.getElementById('preorder-modal');
  modal.style.display = 'none';
  document.getElementById('form-status').style.display = 'none';
}

/* --- Close modal on backdrop click --- */
document.getElementById('preorder-modal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('preorder-modal')) {
    closePreorderModal();
  }
});

/* --- Preorder Form Submit Handler --- */
document.getElementById('preorder-form').addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('po-name').value;
  const email = document.getElementById('po-email').value;
  const statusEl = document.getElementById('form-status');
  const submitBtn = document.querySelector('.submit-btn');

  submitBtn.innerText = 'Submitting...';
  submitBtn.disabled = true;

  try {
    const res = await fetch('/api/preorder', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email })
    });

    const data = await res.json();
    statusEl.style.display = 'block';

    if (res.ok) {
      statusEl.style.color = '#34c759';
      statusEl.innerText = 'Successfully joined waitlist!';
      document.getElementById('preorder-form').reset();
      setTimeout(() => {
        closePreorderModal();
      }, 3000);
      // Bug Fix #3: Don't reset button text on success path (modal will close anyway)
      return;
    } else {
      statusEl.style.color = '#ff3b30';
      statusEl.innerText = data.error || 'An error occurred.';
    }

  } catch (err) {
    statusEl.style.display = 'block';
    statusEl.style.color = '#ff3b30';
    statusEl.innerText = 'Network error. Please try again later.';
  }

  // Only resets on error path now
  submitBtn.innerText = 'Submit';
  submitBtn.disabled = false;
});
