document.addEventListener('DOMContentLoaded', () => {
  const locateBtn = document.getElementById('locate-btn');
  const resultContainer = document.getElementById('result-container');
  const statusText = document.getElementById('status-text');
  const latVal = document.getElementById('lat-val');
  const longVal = document.getElementById('long-val');
  const copyBtns = document.querySelectorAll('.copy-btn');

  // 1. Geolocation Logic
  locateBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      updateStatus('Geolocation is not supported by your browser', true);
      return;
    }

    // UI Loading State
    updateStatus('Locating satellite...', false);
    locateBtn.disabled = true;
    locateBtn.textContent = 'Scanning...';

    navigator.geolocation.getCurrentPosition(
      (position) => {
        // Success
        const lat = position.coords.latitude.toFixed(6);
        const long = position.coords.longitude.toFixed(6);

        // Update DOM
        latVal.textContent = lat;
        longVal.textContent = long;

        // Reveal UI
        resultContainer.classList.remove('hidden');
        updateStatus('Location acquired', false);

        // Reset Button
        locateBtn.disabled = false;
        locateBtn.textContent = 'Update Location';
      },
      (error) => {
        // Error Handling
        let msg = 'Unable to retrieve location';
        if (error.code === 1) msg = 'Permission denied';
        else if (error.code === 2) msg = 'Position unavailable';
        else if (error.code === 3) msg = 'Connection timeout';

        updateStatus(msg, true);
        locateBtn.disabled = false;
        locateBtn.textContent = 'Try Again';
      }, {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });

  // 2. Clipboard & Animation Logic
  copyBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-target');
      const textToCopy = document.getElementById(targetId).textContent;

      if (textToCopy === '--') return; // Don't copy placeholders

      try {
        await navigator.clipboard.writeText(textToCopy);
        triggerCopyAnimation(btn);
      } catch (err) {
        console.error('Failed to copy text: ', err);
        // Fallback for older browsers (though we are ignoring them per prompt)
        alert('Clipboard access denied');
      }
    });
  });

  // Helper: UI Status
  function updateStatus(message, isError) {
    statusText.textContent = message;
    statusText.style.color = isError ? 'var(--accent)' : 'var(--text-secondary)';
  }

  // Helper: Animation Trigger
  function triggerCopyAnimation(buttonElement) {
    // Add class to trigger CSS transition
    buttonElement.classList.add('copied');

    // Remove class after 2 seconds to revert animation
    setTimeout(() => {
      buttonElement.classList.remove('copied');
    }, 2000);
  }
});