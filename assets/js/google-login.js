/* =====================================================
   Google Login (login + register page)
   - our own design for the Google button (like Facebook / Telegram)
   - clicking opens Google's popup -> Google gives an "access token"
   - the server verifies it with Google -> our login token
   ===================================================== */
(function () {
    const gBtn = document.querySelector('.social-btn[aria-label="Google"]');
    if (!gBtn) return;

    // Facebook / Telegram are not available yet
    document.querySelectorAll('.social-btn[aria-label="Facebook"], .social-btn[aria-label="Telegram"]').forEach(b => {
        b.addEventListener('click', () => alert(b.getAttribute('aria-label') + ' login is coming soon. Please use Google or email.'));
    });

    let tokenClient = null;
    let busy = false;

    async function finishLogin(accessToken) {
        try {
            const r = await fetch('/api/auth/google', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ access_token: accessToken })
            });
            const result = await r.json();
            if (!r.ok) { alert(result.message || 'Google sign-in failed.'); return; }
            if (result.need_2fa && window.TalkFavAuth && window.TalkFavAuth.twoFactor) { window.TalkFavAuth.twoFactor(result.ticket); return; }
            if (window.TalkFavAuth) window.TalkFavAuth.finishLogin(result.user);   // Remember me + "Welcome back"
            else localStorage.setItem('user', JSON.stringify(result.user));
            window.location.href = 'dashboard.html';
        } catch (err) {
            console.error(err);
            alert('Server connection failed. Please try again.');
        } finally {
            busy = false;
            gBtn.classList.remove('loading');
        }
    }

    gBtn.title = 'Continue with Google';
    gBtn.addEventListener('click', () => {
        if (!tokenClient) { alert('Google login is not available right now. Please use email and password.'); return; }
        if (busy) return;
        busy = true;
        gBtn.classList.add('loading');
        tokenClient.requestAccessToken();                 // open Google's popup
    });

    fetch('/api/config').then(r => r.json()).then(cfg => {
        if (!cfg || !cfg.googleClientId) return;          // Google is not set up on the server
        const s = document.createElement('script');
        s.src = 'https://accounts.google.com/gsi/client';
        s.async = true;
        s.defer = true;
        s.onload = () => {
            if (!window.google || !google.accounts || !google.accounts.oauth2) return;
            tokenClient = google.accounts.oauth2.initTokenClient({
                client_id: cfg.googleClientId,
                scope: 'openid email profile',            // only name, email and photo
                callback: (resp) => {
                    if (resp && resp.access_token) finishLogin(resp.access_token);
                    else { busy = false; gBtn.classList.remove('loading'); }
                },
                error_callback: () => { busy = false; gBtn.classList.remove('loading'); }   // popup closed
            });
        };
        document.head.appendChild(s);
    }).catch(() => {});
})();