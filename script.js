/* =============================================
   TCET Unofficial Hub - Custom Scripts
   ============================================= */

/* --- Preorder Form Submit Handler --- */
document.getElementById('preorder-form').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('po-name').value;
    const email = document.getElementById('po-email').value;
    const statusEl = document.getElementById('form-status');
    const submitBtn = document.querySelector('.submit-btn');

    submitBtn.innerText = 'Submitting...';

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
                document.getElementById('preorder-modal').style.display = 'none';
                statusEl.style.display = 'none';
            }, 3000);
        } else {
            statusEl.style.color = '#ff3b30';
            statusEl.innerText = data.error || 'An error occurred.';
        }

    } catch (err) {
        statusEl.style.display = 'block';
        statusEl.style.color = '#ff3b30';
        statusEl.innerText = 'Network error. Please try again later.';
    }

    submitBtn.innerText = 'Submit';
});