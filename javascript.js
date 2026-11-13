const emailElement = document.getElementById('email');

if (emailElement) {
    emailElement.addEventListener('click', function (event) {
        event.preventDefault();

        const email = emailElement.dataset.email || 'manas20sinha@gmail.com';
        copyEmailToClipboard(email);
    });
}

// Hide missing GIF images cleanly so the fallback placeholder shows instead
document.querySelectorAll('.project-gif').forEach((img) => {
    img.addEventListener('error', () => {
        img.classList.add('is-missing');
    });
});

function copyEmailToClipboard(email) {
    const copyText = async () => {
        try {
            await navigator.clipboard.writeText(email);
            showToast('Email copied to clipboard!');
        } catch (error) {
            console.error('Failed to copy text: ', error);
            fallbackCopyText(email);
        }
    };

    if (navigator.clipboard && window.isSecureContext) {
        copyText();
        return;
    }

    fallbackCopyText(email);
}

function fallbackCopyText(value) {
    const tempInput = document.createElement('textarea');
    tempInput.value = value;
    tempInput.setAttribute('readonly', '');
    tempInput.style.position = 'fixed';
    tempInput.style.top = '-9999px';
    tempInput.style.left = '-9999px';
    document.body.appendChild(tempInput);
    tempInput.focus();
    tempInput.select();

    try {
        const wasCopied = document.execCommand('copy');
        showToast(wasCopied ? 'Email copied to clipboard!' : 'Unable to copy email. Please copy it manually.');
    } catch (error) {
        console.error('Clipboard fallback failed: ', error);
        showToast('Unable to copy email. Please copy it manually.');
    } finally {
        document.body.removeChild(tempInput);
    }
}

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
    }
    toast.textContent = message;

    if (toast.timeoutId) {
        clearTimeout(toast.timeoutId);
    }

    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');

    toast.timeoutId = setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}