// locationScript.js

document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-address-btn');
    const addressText = document.getElementById('office-address').innerText;

    if (copyBtn) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(addressText).then(() => {
                // Success feedback
                const originalIcon = copyBtn.innerHTML;
                copyBtn.innerHTML = 'Copied!';
                copyBtn.classList.add('copied');

                // Revert back after 2 seconds
                setTimeout(() => {
                    copyBtn.innerHTML = originalIcon;
                    copyBtn.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    }
});