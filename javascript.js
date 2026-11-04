document.getElementById('email').addEventListener('click', function(e) {
    e.preventDefault();
    const emailcpy = "manas20sinha@gmail.com";
    
    navigator.clipboard.writeText(emailcpy).then(() => {
        showToast('Email copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
});

function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;

    if (toast.timeoutId) {
        clearTimeout(toast.timeoutId);
    }

    toast.classList.remove('show');
    void toast.offsetWidth; // Trigger reflow
    toast.classList.add('show');

    toast.timeoutId = setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}



