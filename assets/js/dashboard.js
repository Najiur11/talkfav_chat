// Remember me: if you log in without ticking it, closing and reopening the browser logs you out
(function () {
    try {
        if (localStorage.getItem('tf_temp') === '1' && !/(^|;\s*)tf_alive=1/.test(document.cookie)) {
            localStorage.removeItem('user');
            localStorage.removeItem('tf_temp');
        }
    } catch (e) {}
})();

// =====================================================
// ICON: the same style of line icon everywhere (like WhatsApp / Telegram)
// =====================================================
const ICON_PATHS = {
    smile: '<circle cx="12" cy="12" r="9.2"/><path d="M8.3 14.2a4.6 4.6 0 0 0 7.4 0"/><circle cx="9" cy="9.8" r=".9" fill="currentColor"/><circle cx="15" cy="9.8" r=".9" fill="currentColor"/>',
    paperclip: '<path d="m20.2 11.6-8.4 8.4a5.2 5.2 0 0 1-7.4-7.4l8.4-8.4a3.5 3.5 0 0 1 4.9 4.9l-8.4 8.4a1.7 1.7 0 0 1-2.5-2.5l7.8-7.8"/>',
    poll: '<path d="M4 20h16"/><rect x="5.5" y="11" width="3" height="6" rx="1"/><rect x="10.5" y="6" width="3" height="11" rx="1"/><rect x="15.5" y="9" width="3" height="8" rx="1"/>',
    mic: '<rect x="9" y="3" width="6" height="11.5" rx="3"/><path d="M18.5 11a6.5 6.5 0 0 1-13 0M12 17.5V21M8.5 21h7"/>',
    send: '<path d="M3.4 20.4 21 12 3.4 3.6l-.1 6.5L15 12 3.3 13.9z" fill="currentColor" stroke="none"/>',
    trash: '<path d="M4 7h16M9.5 7V4.8h5V7M6.5 7l.9 12.2a1.8 1.8 0 0 0 1.8 1.6h5.6a1.8 1.8 0 0 0 1.8-1.6L17.5 7M10 11v6M14 11v6"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    more: '<circle cx="5.5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="18.5" cy="12" r="1.4" fill="currentColor"/>',
    pin: '<path d="M9 4h6l-1 5 3 3v1.5H7V12l3-3z"/><path d="M12 13.5V20"/>',
    bellOff: '<path d="M8.6 4.4A6 6 0 0 1 18 9.5c0 3.4.8 5.3 1.6 6.5M6.2 6.6A6 6 0 0 0 6 8.4c0 4.3-1.2 6.5-2 7.6h12.5M10.3 20a2 2 0 0 0 3.4 0M3 3l18 18"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    bell: '<path d="M6 8.4a6 6 0 0 1 12 0c0 4.3 1.2 6.5 2 7.6H4c.8-1.1 2-3.3 2-7.6zM10.3 20a2 2 0 0 0 3.4 0"/>',
    chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-4-1L3 20l1.2-4.4A8.4 8.4 0 1 1 21 11.5z"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 8l-4 4 4 4M6 12h10"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    back: '<path d="m15 6-6 6 6 6"/>',
    pencil: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 8.7-8.7M16 7l2.5 2.5M14 9l2 2"/>',
    devices: '<rect x="3" y="4" width="13" height="10" rx="1.5"/><path d="M7 18h5"/><rect x="16" y="9" width="5" height="11" rx="1.2"/>',
    block: '<circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="m20.5 15.5-4.5-4.5L6 19.5"/>',
    download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 20h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/>',
    volume: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11"/>',
    text: '<path d="M4 7V5h16v2M12 5v14M9 19h6"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.7 1.8-1.7h2.1A4.3 4.3 0 0 0 21 11c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11.5" r="1.2" fill="currentColor"/><circle cx="11" cy="7.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/>',
    alert: '<path d="M12 4 2.8 19.5h18.4z"/><path d="M12 10v4.5M12 17.2v.1"/>',
    reply: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    forward: '<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
    copy: '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M5 9v9a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V9M10 13h4"/>',
    upload: '<path d="M12 20V9M7.5 13.5 12 9l4.5 4.5M5 4h14"/>',
    timer: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2.5h5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    door: '<path d="M14 3.5H6.5v17H14M10 12h11M17.5 8.5 21 12l-3.5 3.5"/>',
    flag: '<path d="M5 21V4M5 4.5c5-3 9 3 14 0v9c-5 3-9-3-14 0"/>',
    minus: '<path d="M5 12h14"/>',
    userMinus: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M16 11h6"/>',
    userPlus: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M19 8v6M16 11h6"/>',
    crown: '<path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z"/>',
    mapPin: '<path d="M12 21s-7-6.1-7-11.5a7 7 0 0 1 14 0C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.2.6 3.5 2.6 3.5 6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/>',
    qr: '<rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM14 19.5h1.5M19.5 14v1.5"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/>',
    share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4"/>',
    scan: '<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16M4 12h16"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    call: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    video: '<rect x="2.5" y="6" width="13.5" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',
    laptop: '<rect x="4" y="5" width="16" height="10.5" rx="1.5"/><path d="M2 19h20"/>',
    camera: '<path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'
};

function icon(name, cls) {
    const span = document.createElement('span');
    span.innerHTML = '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON_PATHS[name] || '') + '</svg>';
    return span.firstChild;
}

// line-icon button (no text, but with a name for screen readers)
function iconBtn(cls, name, label) {
    const b = el('button', cls);
    b.type = 'button';
    b.title = label;
    b.setAttribute('aria-label', label);
    b.appendChild(icon(name));
    return b;
}

// ---------- dark / light (the dashboard's own button) ----------
(function setupThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const holder = document.getElementById('theme-icon');
    if (!btn || !holder) return;
    const paint = () => {
        holder.innerHTML = '';
        holder.appendChild(icon(document.documentElement.getAttribute('data-theme') === 'dark' ? 'sun' : 'moon'));
    };
    paint();
    btn.addEventListener('click', () => {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
        paint();
    });
})();

/* =====================================================
   Talkfav dashboard
   - sidebar tab: Chats / My Friends / Find People / Friend Requests / My Profile
   - unseen message count, notification (toast + sound + browser), seen ticks
   - realtime (Socket.IO): instant message, typing..., online green dot
   ===================================================== */

// When opened through Live Server (5500), calls go to the server on port 3000; otherwise the same server
const API = (location.port && location.port !== '3000') ? 'http://localhost:3000' : '';

const currentUser = JSON.parse(localStorage.getItem('user'));

// ---------- state ----------
let activeTab = 'chats';
let friends = [];
let pending = [];
let searchResults = [];
let searchTerm = '';
let friendFilter = '';
let activeChat = null;          // { id, name, email }
let lastMsgKey = null;
let pollTimer = null;
let unread = {};                // friendId -> { count, last_id, last_message }
let unreadReady = false;        // no notifications on the first load
let lastNotified = {};          // friendId -> last notified message id
let friendsLoaded = false;
let redrawChats = null;         // function that redraws the chat list
let audioCtx = null;
let socket = null;              // Socket.IO connection (if null, falls back to polling)
let socketUp = false;
let online = new Set();         // friends who are online right now
let typingFrom = {};            // friendId -> timeout (they are typing)
let myTypingTimer = null;
let lastTypingSent = 0;
let currentMsgs = [];           // all messages of the open chat (for search / pin)
let sentRequests = [];          // requests I have sent (for Cancel)
let friendStatusFilter = 'all'; // My Friends: all / online / offline
let groups = [];                // my groups (with unread and last message)
let groupInfo = null;           // details of the open group: { group, members }
let groupTyping = {};           // groupId -> { userId: timeout }
const PAGE_SIZE = 50;           // how many messages at a time (matches the server)
let hasMoreOlder = false;       // whether there are older messages above
let loadingOlder = false;
let pinnedList = [];            // pinned messages from the server (even old ones)
let chatSettings = {};          // 'u5' / 'g3' -> { pinned_at, archived, muted }
let showArchived = false;       // whether Chats is showing the archived ones
let mentionPicks = new Map();   // picked with @ in the composer: name -> user id
let statusGroups = [];          // statuses grouped by person [{ user, statuses, all_viewed }]
let chatTimerSec = 0;           // disappearing timer of the open chat (seconds, 0 = off)

// reactions: only the key in the database, the emoji on screen
const REACTION_EMOJI = { love: '❤️', haha: '😂', like: '👍', wow: '😳', fire: '🔥' };

// ---------- 3D emoji (Microsoft Fluent Emoji 3D) ----------
// emoji -> image: ❤️ = 2764-fe0f.webp. The version is pinned, so it will not change suddenly
const EMOJI_CDN = 'https://cdn.jsdelivr.net/npm/@lobehub/fluent-emoji-3d@1.1.0/assets/';
const EMOJI_RE = /\p{Extended_Pictographic}(?:\uFE0F|[\u{1F3FB}-\u{1F3FF}]|\u200D\p{Extended_Pictographic}\uFE0F?)*/gu;

// the emoji in the picker / reactions live on our own server (assets/emoji) - they show even if the CDN is down,
// and the service worker keeps them on the phone. Other emoji come from the CDN (kept on the phone after the first load)
const LOCAL_EMOJI = new Set(['1f600', '1f603', '1f604', '1f601', '1f606', '1f605', '1f602', '1f923', '1f60a', '1f607', '1f642', '1f609', '1f60d', '1f970', '1f618', '1f60b', '1f61c', '1f92a', '1f60e', '1f929', '1f973', '1f60f', '1f612', '1f614', '1f622', '1f62d', '1f624', '1f621', '1f92f', '1f633', '1f97a', '1f631', '1f914', '1f917', '1f92d', '1f634', '1f644', '1f62c', '1f91d', '1f44d', '1f44e', '1f44f', '1f64c', '1f64f', '1f4aa', '1f44b', '270c-fe0f', '1f44c', '2764-fe0f', '1f9e1', '1f49b', '1f49a', '1f499', '1f49c', '1f5a4', '1f494', '1f4af', '1f525', '2728', '1f389', '1f382', '1f339', '2615', '1f355', '26bd', '1f3cf', '1f319', '2b50', '1f4f7', '1f3ac', '1f3a4', '1f3b5', '1f4ce', '1f39e-fe0f', '1f4ca', '1f4cc', '23f3', '1f6ab', '1f441-fe0f', '2705', '1f515', '1f514', '1f465']);

function emojiUrl(emoji) {
    const code = [...emoji].map(c => c.codePointAt(0).toString(16)).join('-');
    return (LOCAL_EMOJI.has(code) ? '/assets/emoji/' : EMOJI_CDN) + code + '.webp';
}

function emojiImg(emoji, extraClass) {
    const img = document.createElement('img');
    img.className = 'emo' + (extraClass ? ' ' + extraClass : '');
    img.src = emojiUrl(emoji);
    img.alt = emoji;                          // copying / a missing image keeps the plain emoji
    img.draggable = false;
    img.loading = 'lazy';
    img.onerror = () => img.replaceWith(document.createTextNode(emoji));   // plain emoji if the image is missing
    return img;
}

// replace emoji in the text with 3D images
function appendRich(parent, text) {
    let i = 0;
    for (const m of (text || '').matchAll(EMOJI_RE)) {
        if (m.index > i) parent.appendChild(document.createTextNode(text.slice(i, m.index)));
        parent.appendChild(emojiImg(m[0]));
        i = m.index + m[0].length;
    }
    if (i < (text || '').length) parent.appendChild(document.createTextNode(text.slice(i)));
}

// ---------- Links: clickable links inside the text + preview card ----------
const URL_RE = /\b(?:https?:\/\/|www\.)[^\s<>"']*[^\s<>"'.,;:!?)\]}]/gi;

function linkHref(raw) { return /^https?:\/\//i.test(raw) ? raw : 'https://' + raw; }

// message text: links become <a>, the rest with emoji
function appendMessageText(parent, text) {
    text = text || '';
    let i = 0;
    for (const m of text.matchAll(URL_RE)) {
        if (m.index > i) appendRich(parent, text.slice(i, m.index));
        const a = document.createElement('a');
        a.className = 'msg-link';
        a.href = linkHref(m[0]);
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = m[0];
        a.addEventListener('click', (e) => e.stopPropagation());
        parent.appendChild(a);
        i = m.index + m[0].length;
    }
    if (i < text.length) appendRich(parent, text.slice(i));
}

function firstLink(text) {
    const m = (text || '').match(URL_RE);
    return m ? linkHref(m[0]) : null;
}

const previewCache = new Map();         // url -> { data } (null = no preview) | { pending: Promise }

function linkCard(p) {
    const card = el('a', 'link-card');
    card.href = p.url;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.addEventListener('click', (e) => e.stopPropagation());
    if (p.image) {
        const img = el('img', 'link-img');
        img.src = p.image;
        img.alt = '';
        img.loading = 'lazy';
        img.referrerPolicy = 'no-referrer';
        img.onerror = () => img.remove();                  // text only if the image does not load
        card.appendChild(img);
    }
    const body = el('span', 'link-body');
    if (p.site) body.appendChild(el('small', 'link-site', p.site));
    if (p.title) body.appendChild(el('strong', 'link-title', p.title));
    if (p.description) body.appendChild(el('span', 'link-desc', p.description));
    card.appendChild(body);
    return card;
}

// preview in the bubble: immediately if cached, otherwise fetched from the server
function attachLinkPreview(bubble, url, msgId) {
    const hit = previewCache.get(url);
    if (hit && 'data' in hit) {
        if (hit.data) bubble.insertBefore(linkCard(hit.data), bubble.querySelector('.time'));
        return;
    }
    let pending = hit && hit.pending;
    if (!pending) {
        pending = request('/api/link-preview?url=' + encodeURIComponent(url))
            .then(d => { const data = (d && d.preview) || null; previewCache.set(url, { data }); return data; })
            .catch(() => { previewCache.delete(url); return null; });
        previewCache.set(url, { pending });
    }
    pending.then(data => {
        if (!data) return;
        const box = $('messageContainer');
        const target = box.querySelector('.msg[data-id="' + msgId + '"]');
        if (!target || target.querySelector('.link-card')) return;
        const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 120;
        target.insertBefore(linkCard(data), target.querySelector('.time'));
        if (nearBottom) box.scrollTop = box.scrollHeight;     // stay at the bottom when the card arrives
    });
}

// show it big when there are only 1-3 emoji (like Messenger)
function isEmojiOnly(text) {
    const t = (text || '').trim();
    if (!t) return false;
    const found = t.match(EMOJI_RE) || [];
    return found.length > 0 && found.length <= 3 && t.replace(EMOJI_RE, '').trim() === '';
}

// ---------- small helpers ----------
const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

const AVATAR_COLORS = [
    ['#2f7bff', '#7c5cff'], ['#16a34a', '#22c55e'], ['#ec1fc8', '#ff5ca8'],
    ['#a020f0', '#c084fc'], ['#f59e0b', '#fb923c'], ['#0ea5e9', '#22d3ee']
];

function makeAvatar(name, extraClass, photo) {
    const a = el('div', 'avatar' + (extraClass ? ' ' + extraClass : ''));
    setAvatar(a, name, photo);
    return a;
}

// avatar + green online dot (the dot sits outside, hence a separate wrapper)
function avatarWithStatus(name, photo, userId) {
    const wrap = el('div', 'av-wrap');
    wrap.appendChild(makeAvatar(name, '', photo));
    const dot = el('i', 'status-dot');
    dot.hidden = !online.has(userId);
    wrap.appendChild(dot);
    return wrap;
}

// the photo if there is one, otherwise the first letter of the name + a color
function setAvatar(node, name, photo) {
    node.textContent = '';
    node.style.background = '';
    if (photo) {
        const img = document.createElement('img');
        img.src = photo;
        img.alt = '';
        node.appendChild(img);
    } else {
        node.textContent = (name || '?').trim().charAt(0).toUpperCase();
        paintAvatar(node, name);
    }
}

function paintAvatar(node, name) {
    let sum = 0;
    for (const ch of (name || '')) sum += ch.charCodeAt(0);
    const [c1, c2] = AVATAR_COLORS[sum % AVATAR_COLORS.length];
    node.style.background = `linear-gradient(135deg, ${c1}, ${c2})`;
}

// sends the login token with every API call. An invalid token goes back to login
let loggingOut = false;
async function authFetch(path, options) {
    options = options || {};
    options.headers = Object.assign({}, options.headers, { Authorization: 'Bearer ' + currentUser.token });
    const res = await fetch(API + path, options);
    if (res.status === 401 && !loggingOut) {
        loggingOut = true;
        localStorage.removeItem('user');
        alert('Session expired. Please login again.');
        window.location.href = 'index.html';
    }
    return res;
}

async function request(path, options) {
    const res = await authFetch(path, options);
    return res.json();
}

function postJSON(path, body) {
    return request(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    });
}

const searchIcon = () => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('width', '18'); s.setAttribute('height', '18'); s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '2');
    s.setAttribute('stroke-linecap', 'round'); s.innerHTML = '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.9-4.9"/>';
    return s;
};

function fmtTime(d) {
    return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

function dayLabel(d) {
    const today = new Date();
    const y = new Date(); y.setDate(today.getDate() - 1);
    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === y.toDateString()) return 'Yesterday';
    return d.toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' });
}

// ---------- start ----------
function init() {
    $('meName').textContent = currentUser.name;
    setAvatar($('meAvatar'), currentUser.name, currentUser.avatar);

    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    $('logoutBtn').addEventListener('click', logout);
    $('backBtn').addEventListener('click', () => $('app').classList.remove('chat-open'));
    $('sendMsgBtn').addEventListener('click', sendMessage);
    // Enter = send, Shift + Enter = new line (can be swapped in Settings: then Ctrl + Enter sends)
    $('messageInput').addEventListener('keydown', e => {
        if (e.key !== 'Enter' || e.isComposing) return;
        const send = prefs.enterSend ? !e.shiftKey : (e.ctrlKey || e.metaKey);
        if (send) { e.preventDefault(); sendMessage(); }
    });
    $('messageInput').addEventListener('input', () => { onTypingInput(); saveDraftSoon(); });
    setupChatExtras();      // search bar, pinned bar, emoji picker

    renderPane();
    loadFriends();
    loadPending();
    loadUnread();

    connectSocket();
    if (typeof setupCallUI === 'function') setupCallUI();

    // much less often while the socket works (backup), every 3 sec when it does not
    let tick = 0;
    setInterval(() => { tick++; if (!socketUp || tick % 10 === 0) loadUnread(); }, 3000);
    setInterval(loadPending, 10000);    // new friend request (backup)
    setInterval(loadFriends, 15000);    // new friend / photo
    setInterval(loadGroups, 15000);     // group (backup, when there is no socket)
    loadGroups();
    loadChatSettings();
    loadMyExtras();
    placeThemeToggle();
    matchMedia('(max-width: 900px)').addEventListener('change', placeThemeToggle);
    setTimeout(openFromHash, 800);                 // coming from a QR / share link
    window.addEventListener('hashchange', openFromHash);
    loadStatuses();
    setInterval(loadStatuses, 5 * 60 * 1000);   // remove once 24 hours have passed
    initPush();                         // if permission was given before, notifications arrive even when the app is closed

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && activeChat) { loadMessages(true); markActiveRead(); }
        if (!document.hidden) updateBadges();
    });

    // browser notification + sound: allowed after the first click (browser rule)
    document.addEventListener('click', () => {
        try { audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)(); if (audioCtx.state === 'suspended') audioCtx.resume(); } catch (e) {}
        try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
    }, { once: true });
}

async function logout() {
    // no more notifications on this device + close the session (do not wait too long)
    try {
        await Promise.race([
            Promise.all([unsubscribePush(), postJSON('/api/auth/logout', {}).catch(() => {})]),
            new Promise(r => setTimeout(r, 1500))
        ]);
    } catch (e) {}
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

function switchTab(tab) {
    if (tab !== activeTab) settingsSection = null;      // opening Settings shows the list first
    activeTab = tab;
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    $('app').classList.remove('chat-open');
    renderPane();
}

// ---------- data loading ----------
async function loadFriends() {
    try {
        const data = await request(`/api/friends/${currentUser.id}`);
        const seen = new Map();
        (data.friends || []).forEach(f => seen.set(f.id, f));
        const next = [...seen.values()];
        const changed = JSON.stringify(next) !== JSON.stringify(friends);
        friends = next;
        if (!changed && friendsLoaded) return;
        friendsLoaded = true;

        // the open chat is no longer a friend (removed / blocked) -> close the chat
        if (activeChat && !activeChat.isGroup && !friends.some(f => f.id === activeChat.id)) closeChat();

        if (activeTab === 'chats' && redrawChats) redrawChats();
        else if (activeTab === 'friends') renderPane();
        else if (activeTab === 'find') { const box = $('searchResults'); if (box) drawSearchResults(box); }
    } catch (err) { console.error(err); }
}

async function loadPending() {
    try {
        const data = await request(`/api/friend-request/pending/${currentUser.id}`);
        const next = data.requests || [];
        const changed = JSON.stringify(next) !== JSON.stringify(pending);
        pending = next;

        const badge = $('reqBadge');
        badge.textContent = pending.length;
        badge.hidden = pending.length === 0;

        const sentData = await request(`/api/friend-request/sent/${currentUser.id}`);
        const nextSent = sentData.requests || [];
        const sentChanged = JSON.stringify(nextSent) !== JSON.stringify(sentRequests);
        sentRequests = nextSent;

        if ((changed || sentChanged) && activeTab === 'requests') renderPane();
        if ((changed || sentChanged) && activeTab === 'find' && searchTerm) {
            const box = $('searchResults');
            if (box) searchUsers(searchTerm, box);                     // keep the Add/Requested button correct
        }
    } catch (err) { console.error(err); }
}

// ---------- middle pane ----------
function renderPane() {
    const body = $('paneBody');
    body.innerHTML = '';
    redrawChats = null;

    if (activeTab === 'chats')    { $('paneTitle').textContent = 'Chats';           renderChats(body); }
    if (activeTab === 'calls')    { $('paneTitle').textContent = 'Calls';           if (typeof renderCallHistory === 'function') renderCallHistory(body); }
    if (activeTab === 'friends')  { $('paneTitle').textContent = 'My Friends';      renderFriends(body); }
    if (activeTab === 'find')     { $('paneTitle').textContent = 'Find People';     renderFind(body); }
    if (activeTab === 'requests') { $('paneTitle').textContent = 'Friend Requests'; renderRequests(body); }
    if (activeTab === 'profile')  { $('paneTitle').textContent = 'My Profile';      renderProfile(body); }
    if (activeTab === 'settings') { $('paneTitle').textContent = 'Settings';        renderSettings(body); }
}

function emptyNote(text, buttonText, onClick) {
    const box = el('div', 'empty-note', text);
    if (buttonText) {
        box.appendChild(document.createElement('br'));
        const b = el('button', 'btn-pill', buttonText);
        b.type = 'button';
        b.addEventListener('click', onClick);
        box.appendChild(b);
    }
    return box;
}

// ---- Chats (groups + friends together, with pin / archive / mute) ----
function renderChats(body) {
    const row = el('div', 'search-row');
    const field = el('div', 'search-field');
    field.appendChild(searchIcon());
    const input = el('input');
    input.type = 'text';
    input.placeholder = 'Search chats...';
    input.value = friendFilter;
    field.appendChild(input);
    row.appendChild(field);
    const saved = iconBtn('icon-btn saved-btn', 'star', 'Saved messages');
    saved.addEventListener('click', openSavedMessages);
    row.appendChild(saved);
    const newGroup = el('button', 'btn-pill new-group-btn');
    newGroup.appendChild(icon('plus'));
    newGroup.appendChild(document.createTextNode('Group'));
    newGroup.type = 'button';
    newGroup.title = 'Create a new group';
    newGroup.addEventListener('click', openCreateGroup);
    row.appendChild(newGroup);
    body.appendChild(row);

    // filter: All / Unread / Favorites / Groups (like WhatsApp)
    const chips = el('div', 'filter-chips chat-filters');
    [['all', 'All'], ['unread', 'Unread'], ['fav', 'Favorites'], ['groups', 'Groups']].forEach(([k, label]) => {
        const c = el('button', 'chip' + (chatFilter === k ? ' active' : ''), label);
        c.type = 'button';
        c.addEventListener('click', () => { chatFilter = k; chips.querySelectorAll('.chip').forEach(x => x.classList.toggle('active', x === c)); draw(); });
        chips.appendChild(c);
    });
    body.appendChild(chips);

    // ⭕ Status strip (me + friends' statuses)
    const strip = el('div', 'status-strip');
    strip.id = 'statusStrip';
    body.appendChild(strip);
    drawStatusStrip();

    const list = el('div');
    body.appendChild(list);

    const draw = () => {
        list.innerHTML = '';
        const q = friendFilter.toLowerCase();
        const all = [
            ...groups.map(g => ({ type: 'group', key: 'g' + g.id, g, name: g.name, unread: isActive({ isGroup: true, id: g.id }) ? 0 : (g.unread || 0), order: g.last_id || 0 })),
            ...friends.map(f => ({ type: 'friend', key: 'u' + f.id, f, name: f.name, email: f.email, unread: (unread[f.id] || {}).count || 0, order: (unread[f.id] || {}).last_id || 0 }))
        ].filter(r => r.name.toLowerCase().includes(q) || (r.email || '').toLowerCase().includes(q));

        const st = (r) => chatSettings[r.key] || {};
        const archivedRows = all.filter(r => st(r).archived);
        // pinned first (newest pin on top), then unread, then the last message
        const rows = all.filter(r => !!st(r).archived === showArchived)
            .filter(r => chatFilter === 'all' || (chatFilter === 'unread' && r.unread) || (chatFilter === 'fav' && st(r).favorite) || (chatFilter === 'groups' && r.type === 'group'))
            .sort((a, b) => {
            const pa = st(a).pinned_at ? new Date(st(a).pinned_at).getTime() : 0;
            const pb = st(b).pinned_at ? new Date(st(b).pinned_at).getTime() : 0;
            return (pb - pa) || (Math.sign(b.unread) - Math.sign(a.unread)) || (b.order - a.order) || a.name.localeCompare(b.name);
        });

        if (friends.length === 0 && groups.length === 0) {
            list.appendChild(emptyNote('No chats yet.', 'Find People', () => switchTab('find')));
            return;
        }

        // "Archived (3)" / "← Back to chats"
        if (showArchived || archivedRows.length) {
            const unreadArch = archivedRows.reduce((n, r) => n + r.unread, 0);
            const ar = el('button', 'item archive-row');
            ar.type = 'button';
            const ai = el('span', 'archive-icon');
            ai.appendChild(icon(showArchived ? 'back' : 'archive'));
            ar.appendChild(ai);
            ar.appendChild(el('strong', '', showArchived ? 'Back to chats' : 'Archived (' + archivedRows.length + ')'));
            if (!showArchived && unreadArch) ar.appendChild(el('b', 'badge muted', String(unreadArch)));
            ar.addEventListener('click', () => { showArchived = !showArchived; draw(); });
            list.appendChild(ar);
        }

        if (rows.length === 0) {
            list.appendChild(emptyNote(showArchived ? 'No archived chats.'
                : chatFilter === 'fav' ? 'No favorites yet. Open a chat\u2019s ⋯ menu and choose "Add to favorites".'
                : chatFilter === 'unread' ? 'You\u2019re all caught up.'
                : chatFilter === 'groups' ? 'No groups yet.' : 'No chat matches your search.'));
            return;
        }

        rows.forEach(r => {
            const s0 = st(r);
            const isGroup = r.type === 'group';
            const muted = isGroup ? !!r.g.muted : !!s0.muted;
            const item = el('div', 'item chat-row' + (isActive(isGroup ? { isGroup: true, id: r.g.id } : r.f) ? ' active' : '') + (r.unread ? ' has-unread' : ''));
            item.tabIndex = 0;
            if (isGroup) {
                const g = r.g;
                const av = el('div', 'av-wrap');
                av.appendChild(makeAvatar(g.name, 'group-av', g.photo));
                av.appendChild(el('i', 'group-mark', '👥'));
                item.appendChild(av);
                const info = el('div', 'item-body');
                info.appendChild(el('strong', '', g.name));
                const typers = groupTypingNames(g.id);
                let sub;
                if (typers) sub = typers;
                else if (!g.last_id) sub = g.member_count + ' members';
                else if (g.last_is_system) sub = (g.last_sender_id === currentUser.id ? 'You' : (g.last_sender_name || '')) + ' ' + g.last_message;
                else sub = (g.last_sender_id === currentUser.id ? 'You' : (g.last_sender_name || '').split(' ')[0]) + ': ' + (g.last_message || '');
                const gdr = !typers && !isActive({ isGroup: true, id: g.id }) && draftFor('g' + g.id);
                if (gdr) { const sm = el('small', 'draft-line'); sm.appendChild(el('b', '', 'Draft: ')); sm.appendChild(document.createTextNode(gdr.replace(/\s+/g, ' '))); info.appendChild(sm); }
                else info.appendChild(el('small', typers ? 'typing-now' : '', sub));
                item.appendChild(info);
                if (g.mention_unread && r.unread) item.appendChild(el('b', 'mention-badge', '@'));
                item.addEventListener('click', () => openGroup(g));
            } else {
                const f = r.f;
                const u = unread[f.id];
                item.appendChild(avatarWithStatus(f.name, f.avatar, f.id));
                const info = el('div', 'item-body');
                info.appendChild(el('strong', '', f.name));
                const typing = !!typingFrom[f.id];
                const dr = !typing && !isActive(f) && draftFor('u' + f.id);
                if (dr) { const sm = el('small', 'draft-line'); sm.appendChild(el('b', '', 'Draft: ')); sm.appendChild(document.createTextNode(dr.replace(/\s+/g, ' '))); info.appendChild(sm); }
                else info.appendChild(el('small', typing ? 'typing-now' : '', typing ? 'typing...' : (u ? u.last_message : (f.username ? '@' + f.username : (f.email || '')))));
                item.appendChild(info);
                item.addEventListener('click', () => openChat(f));
            }
            item.addEventListener('keydown', (e) => { if (e.key === 'Enter') item.click(); });
            const flags = el('span', 'chat-flags');
            if (s0.pinned_at) { const i = icon('pin'); i.setAttribute('aria-label', 'Pinned'); flags.appendChild(i); }
            if (muted) { const i = icon('bellOff'); i.setAttribute('aria-label', 'Muted'); flags.appendChild(i); }
            if (flags.children.length) item.appendChild(flags);
            if (r.unread) item.appendChild(el('b', 'badge' + (muted ? ' muted' : ''), r.unread > 99 ? '99+' : String(r.unread)));

            // ⋯ : Pin / Archive / Mute
            const more = iconBtn('icon-btn chat-more', 'more', 'Chat options');
            more.addEventListener('click', (e) => { e.stopPropagation(); openActionMenu(more, chatOptionItems(r)); });
            item.appendChild(more);
            item.addEventListener('contextmenu', (e) => { e.preventDefault(); openActionMenu(more, chatOptionItems(r)); });
            list.appendChild(item);
        });
    };

    input.addEventListener('input', () => { friendFilter = input.value.trim(); draw(); });
    draw();
    redrawChats = draw;
}

// ---------- Pin / Archive / Mute chat ----------
async function loadChatSettings() {
    try {
        const data = await request('/api/chat-settings');
        const next = {};
        (data.settings || []).forEach(r => { next[r.chat_type + r.chat_id] = r; });
        chatSettings = next;
        applyWallpaper();
        updateBadges();
        if (activeTab === 'chats' && redrawChats) redrawChats();
    } catch (err) { console.error(err); }
}

function isChatMuted(type, id) {
    if (type === 'g') { const g = groups.find(x => x.id === id); return !!(g && g.muted); }
    return !!(chatSettings['u' + id] || {}).muted;
}

function chatOptionItems(r) {
    const type = r.type === 'group' ? 'g' : 'u';
    const id = r.type === 'group' ? r.g.id : r.f.id;
    const s0 = chatSettings[type + id] || {};
    const muted = isChatMuted(type, id);
    return [
        { label: s0.favorite ? 'Remove from favorites' : 'Add to favorites', action: () => setChatSetting(type, id, { favorite: !s0.favorite }) },
        { label: s0.pinned_at ? '📍 Unpin chat' : '📌 Pin chat', action: () => setChatSetting(type, id, { pinned: !s0.pinned_at }) },
        { label: s0.archived ? '📤 Unarchive' : '🗄️ Archive', action: () => setChatSetting(type, id, { archived: !s0.archived }) },
        { label: muted ? '🔔 Unmute' : '🔕 Mute', action: () => setChatSetting(type, id, { muted: !muted }) }
    ];
}

async function setChatSetting(type, id, change) {
    try {
        const r = await postJSON('/api/chat-settings', Object.assign({ type, id }, change));
        if (!r.ok) { alert(r.message || 'Could not update chat.'); return; }
        if (change.muted !== undefined && type === 'g') {
            const g = groups.find(x => x.id === id);
            if (g) g.muted = change.muted;
        }
        await loadChatSettings();
        if (change.archived) showToast('Archived', 'Find it under "Archived" at the top of Chats.');
        else if (change.muted !== undefined) showToast('Notifications', change.muted ? 'Chat muted 🔕' : 'Chat unmuted 🔔');
    } catch (err) { console.error(err); }
}

// ---- My Friends ----
function renderFriends(body) {
    if (friends.length === 0) {
        body.appendChild(emptyNote('You have no friends yet.', 'Find People', () => switchTab('find')));
        return;
    }

    // Online / Offline filter
    const onCount = friends.filter(f => online.has(f.id)).length;
    const chips = el('div', 'filter-chips');
    [['all', 'All', friends.length], ['online', 'Online', onCount], ['offline', 'Offline', friends.length - onCount]].forEach(([key, label, n]) => {
        const c = el('button', 'chip' + (friendStatusFilter === key ? ' active' : ''), label + ' (' + n + ')');
        c.type = 'button';
        c.addEventListener('click', () => { friendStatusFilter = key; renderPane(); });
        chips.appendChild(c);
    });
    body.appendChild(chips);

    const shown = friends
        .filter(f => friendStatusFilter === 'all' || (friendStatusFilter === 'online') === online.has(f.id))
        .sort((a, b) => (online.has(b.id) - online.has(a.id)) || a.name.localeCompare(b.name));   // online first

    if (!shown.length) {
        body.appendChild(emptyNote(friendStatusFilter === 'online' ? 'No friends online right now.' : 'Everyone is online!'));
        return;
    }

    shown.forEach(f => {
        const item = el('div', 'item');
        const av = avatarWithStatus(f.name, f.avatar, f.id);
        av.classList.add('clickable');
        av.addEventListener('click', () => openProfile(f.id));
        item.appendChild(av);
        const info = el('div', 'item-body clickable');
        info.appendChild(el('strong', '', f.name));
        const isOn = online.has(f.id);
        info.appendChild(el('small', isOn ? 'online-now' : '', isOn ? 'Online' : (lastSeenText(f.last_seen_at) || (f.username ? '@' + f.username : f.email) || '')));
        info.addEventListener('click', () => openProfile(f.id));
        item.appendChild(info);

        const msg = el('button', 'btn-sm', 'Message');
        msg.type = 'button';
        msg.addEventListener('click', () => openChat(f));
        item.appendChild(msg);

        const more = el('button', 'icon-btn more-btn', '⋯');
        more.type = 'button';
        more.title = 'More';
        more.addEventListener('click', (e) => { e.stopPropagation(); openActionMenu(more, friendMenuItems(f, 'friend')); });
        item.appendChild(more);
        body.appendChild(item);
    });
}

// ---- Find People ----
function renderFind(body) {
    const row = el('div', 'search-row');
    const field = el('div', 'search-field');
    field.appendChild(searchIcon());
    const input = el('input');
    input.type = 'text';
    input.id = 'searchQuery';
    input.placeholder = 'Search by name or email...';
    input.value = searchTerm;
    field.appendChild(input);
    row.appendChild(field);
    const btn = el('button', 'btn-pill', 'Search');
    btn.id = 'searchBtn';
    btn.type = 'button';
    row.appendChild(btn);
    body.appendChild(row);

    const results = el('div');
    results.id = 'searchResults';
    body.appendChild(results);

    drawSearchResults(results);

    const run = () => searchUsers(input.value.trim(), results);
    btn.addEventListener('click', run);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') run(); });
}

async function searchUsers(query, results) {
    searchTerm = query;
    if (!query) { searchResults = []; drawSearchResults(results); return; }

    try {
        const data = await request(`/api/users/search?query=${encodeURIComponent(query)}&currentUserId=${currentUser.id}`);
        searchResults = data.users || [];
        drawSearchResults(results, true);
    } catch (err) { console.error(err); }
}

function drawSearchResults(container, searched) {
    container.innerHTML = '';
    if (searchResults.length === 0) {
        if (searched) container.appendChild(emptyNote('No users found.'));
        else drawSuggestions(container);              // "People you may know" when nothing is being searched
        return;
    }

    searchResults.forEach(user => {
        const item = el('div', 'item');
        const av = makeAvatar(user.name, 'clickable', user.avatar);
        av.addEventListener('click', () => openProfile(user.id));
        item.appendChild(av);
        const info = el('div', 'item-body clickable');
        info.appendChild(el('strong', '', user.name));
        info.appendChild(el('small', '', user.username ? '@' + user.username : (user.country || '')));
        info.addEventListener('click', () => openProfile(user.id));
        item.appendChild(info);

        // the server tells us the relationship: friend / sent / received / none
        const rel = user.relation || (friends.some(f => f.id === user.id) ? 'friend' : 'none');
        if (rel === 'friend') {
            item.appendChild(el('span', 'tag', 'Friend'));
        } else if (rel === 'sent') {
            const c = el('button', 'btn-sm ghost', 'Requested ✕');
            c.type = 'button';
            c.title = 'Cancel request';
            c.addEventListener('click', () => cancelRequest(user.id, c));
            item.appendChild(c);
        } else if (rel === 'received') {
            const a = el('button', 'btn-sm green', 'Accept');
            a.type = 'button';
            a.addEventListener('click', () => acceptRequest(user.request_id, a));
            item.appendChild(a);
        } else {
            const add = el('button', 'btn-sm', 'Add Friend');
            add.type = 'button';
            add.addEventListener('click', () => sendRequest(user.id, add));
            item.appendChild(add);
        }
        container.appendChild(item);
    });
}

// redraw search / profile after a friend request (the button state changes)
function refreshAfterFriendAction() {
    loadPending();
    loadFriends();
    const box = $('searchResults');
    if (activeTab === 'find' && box && searchTerm) searchUsers(searchTerm, box);
}

async function sendRequest(receiverId, btn) {
    try {
        if (btn) btn.disabled = true;
        const res = await authFetch('/api/friend-request/send', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ receiver_id: receiverId })
        });
        const result = await res.json();
        if (!res.ok) {
            if (btn) btn.disabled = false;
            alert(result.message || 'Failed to send request');
            return false;
        }
        refreshAfterFriendAction();
        return true;
    } catch (err) { if (btn) btn.disabled = false; console.error(err); return false; }
}

async function cancelRequest(receiverId, btn) {
    try {
        if (btn) btn.disabled = true;
        const r = await postJSON('/api/friend-request/cancel', { receiver_id: receiverId });
        if (!r.ok) { if (btn) btn.disabled = false; alert(r.message || 'Could not cancel.'); return false; }
        refreshAfterFriendAction();
        return true;
    } catch (err) { if (btn) btn.disabled = false; console.error(err); return false; }
}

async function rejectRequest(senderId, btn) {
    try {
        if (btn) btn.disabled = true;
        const r = await postJSON('/api/friend-request/decline', { sender_id: senderId });
        if (!r.ok) { if (btn) btn.disabled = false; alert(r.message || 'Could not reject.'); return false; }
        refreshAfterFriendAction();
        return true;
    } catch (err) { if (btn) btn.disabled = false; console.error(err); return false; }
}

// ---- Friend Requests ----
function renderRequests(body) {
    if (pending.length === 0 && sentRequests.length === 0) {
        body.appendChild(emptyNote('No pending requests.', 'Find People', () => switchTab('find')));
        return;
    }

    // requests I have received: Accept / Reject
    if (pending.length) {
        body.appendChild(el('div', 'count-note', 'Received (' + pending.length + ')'));
        pending.forEach(r => {
            const item = el('div', 'item');
            const av = makeAvatar(r.name, 'clickable', r.avatar);
            av.addEventListener('click', () => openProfile(r.sender_id));
            item.appendChild(av);
            const info = el('div', 'item-body clickable');
            info.appendChild(el('strong', '', r.name));
            info.appendChild(el('small', '', r.username ? '@' + r.username : ''));
            info.addEventListener('click', () => openProfile(r.sender_id));
            item.appendChild(info);

            const accept = el('button', 'btn-sm green', 'Accept');
            accept.type = 'button';
            accept.addEventListener('click', () => acceptRequest(r.request_id, accept));
            item.appendChild(accept);
            const reject = el('button', 'btn-sm ghost', 'Reject');
            reject.type = 'button';
            reject.addEventListener('click', () => rejectRequest(r.sender_id, reject));
            item.appendChild(reject);
            body.appendChild(item);
        });
    }

    // requests I have sent: Cancel
    if (sentRequests.length) {
        body.appendChild(el('div', 'count-note', 'Sent (' + sentRequests.length + ')'));
        sentRequests.forEach(r => {
            const item = el('div', 'item');
            const av = makeAvatar(r.name, 'clickable', r.avatar);
            av.addEventListener('click', () => openProfile(r.receiver_id));
            item.appendChild(av);
            const info = el('div', 'item-body clickable');
            info.appendChild(el('strong', '', r.name));
            info.appendChild(el('small', '', 'Waiting for reply'));
            info.addEventListener('click', () => openProfile(r.receiver_id));
            item.appendChild(info);
            const cancel = el('button', 'btn-sm ghost', 'Cancel');
            cancel.type = 'button';
            cancel.addEventListener('click', () => cancelRequest(r.receiver_id, cancel));
            item.appendChild(cancel);
            body.appendChild(item);
        });
    }
}

async function acceptRequest(requestId, btn) {
    try {
        if (btn) btn.disabled = true;
        const r = await postJSON('/api/friend-request/accept', { request_id: requestId });
        if (r.message && /not allowed/i.test(r.message)) { alert('This request is no longer available.'); }
        await loadPending();
        await loadFriends();
        renderPane();
        return true;
    } catch (err) { if (btn) btn.disabled = false; console.error(err); return false; }
}

// ---- My Profile ----
function renderProfile(body) {
    const card = el('div', 'profile-card');

    // ---- Cover photo ----
    const cover = el('div', 'cover-box');
    paintCover(cover, currentUser.cover);
    const coverFile = el('input');
    coverFile.type = 'file';
    coverFile.accept = 'image/*';
    coverFile.hidden = true;
    coverFile.addEventListener('change', () => { if (coverFile.files[0]) uploadCover(coverFile.files[0], cover); coverFile.value = ''; });
    const coverBtn = el('button', 'cover-btn');
    coverBtn.appendChild(icon('image'));
    coverBtn.appendChild(document.createTextNode(currentUser.cover ? 'Change cover' : 'Add cover'));
    coverBtn.type = 'button';
    coverBtn.addEventListener('click', () => coverFile.click());
    cover.appendChild(coverBtn);
    if (currentUser.cover) {
        const rmCover = el('button', 'cover-btn cover-rm', '✕');
        rmCover.type = 'button';
        rmCover.title = 'Remove cover';
        rmCover.addEventListener('click', removeCover);
        cover.appendChild(rmCover);
    }
    cover.appendChild(coverFile);
    card.appendChild(cover);
    syncMyCover();

    // ---- photo + camera button ----
    const wrap = el('div', 'avatar-edit');
    wrap.appendChild(makeAvatar(currentUser.name, 'xl', currentUser.avatar));

    const cam = el('button', 'cam-btn');
    cam.type = 'button';
    cam.title = 'Change photo';
    cam.setAttribute('aria-label', 'Change photo');
    cam.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.5"/></svg>';
    wrap.appendChild(cam);

    const file = el('input');
    file.type = 'file';
    file.accept = 'image/*';
    file.hidden = true;
    wrap.appendChild(file);

    cam.addEventListener('click', () => file.click());
    file.addEventListener('change', () => { if (file.files[0]) uploadPhoto(file.files[0]); });
    card.appendChild(wrap);

    card.appendChild(el('h3', '', currentUser.name));
    if (currentUser.username) card.appendChild(el('div', 'profile-username', '@' + currentUser.username));
    if (currentUser.bio) card.appendChild(el('p', 'profile-bio', currentUser.bio));
    if (currentUser.links && currentUser.links.length) card.appendChild(profileLinks(currentUser.links));

    if (currentUser.avatar) {
        const rm = el('button', 'link-btn', 'Remove photo');
        rm.type = 'button';
        rm.addEventListener('click', () => savePhoto(''));
        card.appendChild(rm);
    }

    const rows = el('div', 'info-rows');
    [['Email', currentUser.email], ['Country', currentUser.country || 'N/A'], ['Phone', currentUser.phone || 'N/A']].forEach(([k, v]) => {
        const r = el('div', 'info-row');
        r.appendChild(el('span', '', k));
        r.appendChild(el('b', '', v));
        rows.appendChild(r);
    });
    card.appendChild(rows);

    // ---- only two options: Edit profile + Settings (everything else is in Settings) ----
    const acts = el('div', 'profile-actions');
    const edit = el('button', 'btn-soft');
    edit.type = 'button';
    edit.appendChild(icon('pencil'));
    edit.appendChild(document.createTextNode('Edit profile'));
    edit.addEventListener('click', openEditProfile);
    const set = el('button', 'btn-soft');
    set.type = 'button';
    set.appendChild(icon('gear'));
    set.appendChild(document.createTextNode('Settings'));
    set.addEventListener('click', () => switchTab('settings'));
    acts.appendChild(edit);
    acts.appendChild(set);
    card.appendChild(acts);
    const share = el('button', 'btn-soft share-wide');
    share.type = 'button';
    share.appendChild(icon('qr'));
    share.appendChild(document.createTextNode('Share profile · QR code'));
    share.addEventListener('click', openShareCard);
    card.appendChild(share);
    body.appendChild(card);
}

async function loadBlocked(list) {
    try {
        const data = await request('/api/users/blocked');
        list.innerHTML = '';
        const users = data.users || [];
        if (!users.length) { list.appendChild(el('small', 'muted-note', "You haven't blocked anyone.")); return; }
        users.forEach(u => {
            const item = el('div', 'item');
            item.appendChild(makeAvatar(u.name, '', u.avatar));
            const info = el('div', 'item-body');
            info.appendChild(el('strong', '', u.name));
            info.appendChild(el('small', '', 'Blocked'));
            item.appendChild(info);
            const ub = el('button', 'btn-sm ghost', 'Unblock');
            ub.type = 'button';
            ub.addEventListener('click', async () => {
                if (await unblockUser(u)) loadBlocked(list);
            });
            item.appendChild(ub);
            list.appendChild(item);
        });
    } catch (err) { console.error(err); }
}

// ---------- Cover photo ----------
function paintCover(box, url) {
    box.classList.toggle('has-cover', !!url);
    box.style.backgroundImage = url ? 'url("' + cldUrl(url, 'c_fill,w_900,h_300,q_auto,f_auto') + '")' : '';
}

// older logins have no cover, so fetch it once from the server
let coverSynced = false;
async function syncMyCover() {
    if (coverSynced) return;
    coverSynced = true;
    try {
        const data = await request('/api/users/' + currentUser.id + '/profile');
        const c = (data.user && data.user.cover) || null;
        if (c !== (currentUser.cover || null)) {
            currentUser.cover = c;
            localStorage.setItem('user', JSON.stringify(currentUser));
            if (activeTab === 'profile') renderPane();
        }
    } catch (e) {}
}

async function uploadCover(file, box) {
    if (!file.type.startsWith('image/')) { alert('Please choose an image file.'); return; }
    if (file.size > UPLOAD_LIMIT_MB.image * 1024 * 1024) { alert('Cover photo is too large. Max ' + UPLOAD_LIMIT_MB.image + ' MB.'); return; }
    const label = el('div', 'cover-progress', 'Uploading 0%');
    box.appendChild(label);
    try {
        const sig = await postJSON('/api/upload/sign', { kind: 'image', size: file.size, name: file.name });
        if (!sig.ok) throw new Error(sig.message || 'Upload not allowed');
        const form = new FormData();
        form.append('file', file);
        Object.entries(sig.fields).forEach(([k, v]) => form.append(k, v));
        const fakeItem = { setProgress(p) { label.textContent = p < 100 ? 'Uploading ' + p + '%' : 'Saving...'; } };
        const result = await xhrUpload(sig.uploadUrl, form, fakeItem);
        const r = await postJSON('/api/users/cover', { url: result.secure_url, public_id: result.public_id });
        if (!r.ok) throw new Error(r.message || 'Could not save cover');
        currentUser.cover = r.cover;
        localStorage.setItem('user', JSON.stringify(currentUser));
        if (activeTab === 'profile') renderPane();
    } catch (err) {
        console.error(err);
        label.remove();
        alert('Could not upload cover: ' + err.message);
    }
}

async function removeCover() {
    if (!confirm('Remove your cover photo?')) return;
    try {
        const r = await postJSON('/api/users/cover', {});
        if (!r.ok) { alert(r.message || 'Could not remove cover.'); return; }
        currentUser.cover = null;
        localStorage.setItem('user', JSON.stringify(currentUser));
        if (activeTab === 'profile') renderPane();
    } catch (err) { console.error(err); }
}

// ---- profile photo upload ----
// the photo is resized in the browser (192x192 square), so big phone photos work too
function resizeToJpeg(file, size) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image();
        img.onload = () => {
            const side = Math.min(img.width, img.height);
            const sx = (img.width - side) / 2;
            const sy = (img.height - side) / 2;
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = size;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, size, size);
            ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
            URL.revokeObjectURL(url);
            resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Not an image')); };
        img.src = url;
    });
}

async function uploadPhoto(file) {
    if (!file.type.startsWith('image/')) { alert('Please choose an image file.'); return; }
    try {
        const dataUrl = await resizeToJpeg(file, 192);
        await savePhoto(dataUrl);
    } catch (err) {
        console.error(err);
        alert('Could not read this photo. Please try another one.');
    }
}

async function savePhoto(dataUrl) {
    try {
        const res = await authFetch('/api/users/avatar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: currentUser.id, avatar: dataUrl })
        });
        const result = await res.json();
        if (!res.ok) { alert(result.message || 'Could not save photo'); return; }

        currentUser.avatar = result.avatar;                       // null means it was deleted
        localStorage.setItem('user', JSON.stringify(currentUser));
        setAvatar($('meAvatar'), currentUser.name, currentUser.avatar);
        if (activeTab === 'profile') renderPane();
    } catch (err) {
        console.error(err);
        alert('Server connection failed. Please try again.');
    }
}

// ---------- chat ----------
// a group id and a user id can be the same number, so they are kept apart as "g5" / "u5"
function chatKey(c) { return c ? (c.isGroup ? 'g' : 'u') + c.id : ''; }
function isActive(c) { return !!activeChat && chatKey(activeChat) === chatKey(c); }
function isGroupChat() { return !!(activeChat && activeChat.isGroup); }
// where the message goes: to a friend or a group
function chatTarget() { return isGroupChat() ? { group_id: activeChat.id } : { receiver_id: activeChat.id }; }

function openChat(friend) {
    if (activeChat && !isActive(friend)) sendTyping(false);   // stop typing in the previous chat
    // keep the text of the previous chat as a draft (not while editing)
    clearTimeout(draftTimer);                       // so the old timer does not wipe the draft with the new chat's empty text
    if (activeChat && !isActive(friend) && !(composeMode && composeMode.type === 'edit')) saveDraftNow(chatKey(activeChat));
    exitSelectMode();
    // how many unread messages there were (before reading), for the divider
    openUnreadCount = friend.isGroup
        ? ((groups.find(g => g.id === friend.id) || {}).unread || 0)
        : ((unread[friend.id] || {}).count || 0);
    unreadDividerId = null;
    newWhileAway = 0;
    activeChat = friend;
    lastMsgKey = null;
    const isGroup = !!friend.isGroup;
    if (!isGroup) groupInfo = null;

    $('chatEmpty').hidden = true;
    $('chatSection').hidden = false;
    $('app').classList.add('chat-open');

    $('chatTitle').textContent = friend.name;
    setAvatar($('chatAvatar'), friend.name, isGroup ? friend.photo : friend.avatar);
    // no calls in groups
    $('audioCallBtn').hidden = isGroup;
    $('videoCallBtn').hidden = isGroup;
    applyComposerPermission();
    refreshChatHead();

    $('messageContainer').innerHTML = '';
    if (activeTab === 'chats') renderPane();       // highlight active chat

    // new chat: clear the old chat's messages first, then load the last 50
    currentMsgs = [];
    hasMoreOlder = false;
    pinnedList = [];
    markActiveRead();
    loadMessages(true);
    clearInterval(pollTimer);
    pollTimer = setInterval(() => { if (!socketUp) loadMessages(false); }, 3000);   // auto-refresh when there is no socket
    if (composeMode) cancelCompose();               // reply/edit does not carry over to another chat
    restoreDraft();                                 // this chat's draft (if any)
    closeSearch();
    stopRecording(true);                            // moving to another chat cancels the recording
    pinIndex = 0;
    if (isGroup) loadGroupInfo(friend.id);
    chatTimerSec = 0;
    loadChatTimer();
    applyWallpaper();
    closeGifPanel();
    $('messageInput').focus();
}

function openGroup(g) {
    groupInfo = null;
    openChat({ isGroup: true, id: g.id, name: g.name, photo: g.photo, member_count: g.member_count });
}

// mark the open chat as "read"
function markActiveRead() {
    if (!activeChat) return;
    if (activeChat.isGroup) markGroupRead(activeChat.id);
    else markRead(activeChat.id);
}

// ---------- message menu (⋮) ----------
let msgMenu = null;
let menuOpenedAt = 0;

function closeMsgMenu() {
    if (msgMenu) { msgMenu.remove(); msgMenu = null; }
}

function openMsgMenu(msg, anchor) {
    closeMsgMenu();
    menuOpenedAt = Date.now();
    const isMe = msg.sender_id === currentUser.id;

    // which options to show (Edit/Unsend too for your own message)
    let items;
    if (msg.deleted_at) {
        // only "Delete for me" on an unsent message
        items = [{ label: '🗑️ Delete for me', action: () => deleteForMe(msg), danger: true }];
    } else {
        items = [
            { label: '↩️ Reply',   action: () => startReply(msg) },
            { label: '➡️ Forward', action: () => openForward(msg) },
            { label: '📋 Copy',    action: () => navigator.clipboard && navigator.clipboard.writeText(msg.message || msg.attachment_url || '') },
            { label: msg.pinned_at ? '📍 Unpin' : '📌 Pin', action: () => togglePin(msg) },
            { label: msg.saved ? '☆ Unsave' : '⭐ Save', action: () => toggleSave(msg) }
        ];
        if (isMe && isGroupChat()) items.push({ label: '👁 Seen by', action: () => openSeenBy(msg) });
        if (isMe) {
            if (msg.message && !msg.poll) items.push({ label: '✏️ Edit',   action: () => startEdit(msg) });   // only the text can be edited
            items.push({ label: '🚫 Unsend', action: () => unsendMessage(msg), danger: true });
        }
        items.push({ label: 'Select', action: () => startSelect(msg) });
        items.push({ label: '🗑️ Delete for me', action: () => deleteForMe(msg), danger: true });
    }

    msgMenu = el('div', 'msg-menu');

    // 5 reactions on top (not on unsent messages)
    if (!msg.deleted_at) {
        const mine = (msg.reactions || []).find(r => r.user_id === currentUser.id);
        const row = el('div', 'react-row');
        Object.entries(REACTION_EMOJI).forEach(([key, emoji]) => {
            const b = el('button', 'react-pick' + (mine && mine.reaction === key ? ' active' : ''));
            b.appendChild(emojiImg(emoji));
            b.type = 'button';
            b.title = key;
            b.addEventListener('click', (e) => { e.stopPropagation(); closeMsgMenu(); reactTo(msg, key); });
            row.appendChild(b);
        });
        msgMenu.appendChild(row);
    }

    items.forEach(item => {
        const b = menuItemButton(item);
        b.addEventListener('click', (e) => { e.stopPropagation(); closeMsgMenu(); item.action(); });
        msgMenu.appendChild(b);
    });
    document.body.appendChild(msgMenu);

    // place the menu next to its anchor, never off screen
    const r = anchor.getBoundingClientRect();
    const m = msgMenu.getBoundingClientRect();
    let top = r.bottom + 4;
    if (top + m.height > window.innerHeight - 8) top = r.top - m.height - 4;   // above if there is no room below
    let left = isMe ? r.right - m.width : r.left;
    left = Math.max(8, Math.min(left, window.innerWidth - m.width - 8));
    msgMenu.style.top = top + 'px';
    msgMenu.style.left = left + 'px';
}

// clicking outside or pressing Esc closes the menu
document.addEventListener('click', () => { if (Date.now() - menuOpenedAt > 400) closeMsgMenu(); });
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeMsgMenu();
    closeForward();
    closeEmojiPanel();
    closeGifPanel();
    if ($('lightbox')) { closeLightbox(); return; }
    if (sv) { closeStatusViewer(); return; }
    if (selectMode) { exitSelectMode(); return; }
    if ($('modalOverlay')) { closeModal(); return; }
    if (recorder && recorder.state === 'recording') { stopRecording(true); return; }
    if (composeMode) cancelCompose();
    else if (searchOpen) closeSearch();
});

// a ⋮ button on each message bubble + long press on mobile
function attachMsgMenu(bubble, msg) {
    const btn = el('button', 'msg-more', '⋮');
    btn.type = 'button';
    btn.title = 'More';
    btn.addEventListener('click', (e) => { e.stopPropagation(); openMsgMenu(msg, btn); });
    bubble.appendChild(btn);

    let pressTimer = null;
    const cancel = () => { clearTimeout(pressTimer); pressTimer = null; };
    bubble.addEventListener('touchstart', () => {
        pressTimer = setTimeout(() => { pressTimer = null; openMsgMenu(msg, bubble); }, 500);
    }, { passive: true });
    bubble.addEventListener('touchend', cancel);
    bubble.addEventListener('touchmove', cancel);
}

// ---------- Unsend / Delete for me ----------
async function unsendMessage(msg) {
    if (!confirm('Unsend this message for everyone?')) return;
    try {
        const r = await postJSON('/api/messages/unsend', { message_id: msg.id });
        if (!r.ok) return alert(r.message || 'Could not unsend.');
        loadMessages(false);
        loadUnread();
    } catch (err) { console.error(err); }
}

async function deleteForMe(msg) {
    if (!confirm('Delete this message for you? The other person will still see it.')) return;
    try {
        const r = await postJSON('/api/messages/delete-for-me', { message_id: msg.id });
        if (!r.ok) return alert(r.message || 'Could not delete.');
        loadMessages(false);
    } catch (err) { console.error(err); }
}

// ---------- Reply / Edit (bar above the message box) ----------
let composeMode = null;          // { type: 'reply' | 'edit', msg }

function senderName(id) {
    if (id === currentUser.id) return 'You';
    if (isGroupChat()) return groupMemberName(id);
    return activeChat && activeChat.id === id ? activeChat.name : 'Friend';
}

function shortText(t, n) {
    t = t || '';
    return t.length > n ? t.slice(0, n) + '…' : t;
}

function showComposeBar() {
    let bar = $('composeBar');
    if (!bar) {
        bar = el('div', 'compose-bar');
        bar.id = 'composeBar';
        const composer = document.querySelector('.composer');
        composer.parentNode.insertBefore(bar, composer);
    }
    bar.innerHTML = '';
    if (!composeMode) { bar.hidden = true; return; }
    bar.hidden = false;

    const { type, msg } = composeMode;
    const info = el('div', 'compose-info');
    info.appendChild(el('strong', '', type === 'edit' ? 'Editing message' : 'Replying to ' + senderName(msg.sender_id)));
    info.appendChild(el('span', '', shortText(previewText(msg), 80)));
    bar.appendChild(info);

    const x = el('button', 'compose-close', '✕');
    x.type = 'button';
    x.title = 'Cancel';
    x.addEventListener('click', cancelCompose);
    bar.appendChild(x);
}

function startReply(msg) {
    if (composeMode && composeMode.type === 'edit') $('messageInput').value = '';
    composeMode = { type: 'reply', msg };
    showComposeBar();
    $('messageInput').focus();
}

function startEdit(msg) {
    composeMode = { type: 'edit', msg };
    showComposeBar();
    const input = $('messageInput');
    input.value = msg.message;
    autoGrowInput();
    input.focus();
}

function cancelCompose() {
    const wasEdit = composeMode && composeMode.type === 'edit';
    composeMode = null;
    showComposeBar();
    if (wasEdit) { $('messageInput').value = ''; restoreDraft(); }
}

// a short preview of the original message above a reply
function replyQuote(msg) {
    const q = el('div', 'reply-quote');
    q.appendChild(el('strong', '', msg.reply_sender_id === currentUser.id ? 'You' : (msg.reply_sender_name || senderName(msg.reply_sender_id))));
    let text;
    if (msg.reply_message === null || msg.reply_message === undefined) text = 'Message not available';
    else if (msg.reply_deleted_at) text = 'Message unsent';
    else if (!msg.reply_message && msg.reply_attachment_type) text = attachLabel(msg.reply_attachment_type, msg.reply_attachment_name);
    else text = shortText(msg.reply_message, 90);
    const qs = el('span');
    appendRich(qs, text);
    q.appendChild(qs);
    q.addEventListener('click', (e) => { e.stopPropagation(); jumpToMessage(msg.reply_to_id); });
    return q;
}

// clicking the preview scrolls to the original message + a short blink.
// if the message is old (not loaded yet), load the older ones first
async function jumpToMessage(id, quiet) {
    await ensureLoaded(id);
    const target = document.querySelector('#messageContainer .msg[data-id="' + id + '"]');
    if (!target) return false;                 // not available if it was "Deleted for me"
    target.scrollIntoView({ behavior: quiet ? 'auto' : 'smooth', block: 'center' });
    if (!quiet) {
        target.classList.add('flash');
        setTimeout(() => target.classList.remove('flash'), 1200);
    }
    return true;
}

// ---------- Forward (to several friends at once) ----------
function closeForward() {
    const o = $('fwdOverlay');
    if (o) o.remove();
}

function openForward(msgOrList) {
    closeForward();
    const list0 = Array.isArray(msgOrList) ? msgOrList : [msgOrList];
    const msg = list0[0];
    const chosen = new Set();

    const overlay = el('div', 'fwd-overlay');
    overlay.id = 'fwdOverlay';
    const box = el('div', 'fwd-box');
    box.appendChild(el('h3', '', list0.length > 1 ? 'Forward ' + list0.length + ' messages' : 'Forward message'));
    box.appendChild(el('p', 'fwd-preview', list0.length > 1 ? list0.map(m => shortText(previewText(m), 40)).slice(0, 3).join(' · ') + (list0.length > 3 ? ' …' : '') : shortText(previewText(msg), 120)));

    const send = el('button', 'btn-sm', 'Send');
    send.type = 'button';
    send.disabled = true;
    const updateSend = () => {
        send.disabled = chosen.size === 0;
        send.textContent = chosen.size ? 'Send (' + chosen.size + ')' : 'Send';
    };

    const list = el('div', 'fwd-list');
    if (friends.length === 0) list.appendChild(el('p', 'fwd-empty', 'No friends yet.'));
    friends.slice().sort((a, b) => a.name.localeCompare(b.name)).forEach(f => {
        const row = el('label', 'fwd-row');
        const cb = el('input');
        cb.type = 'checkbox';
        cb.addEventListener('change', () => {
            if (cb.checked) chosen.add(f.id); else chosen.delete(f.id);
            updateSend();
        });
        row.appendChild(cb);
        row.appendChild(makeAvatar(f.name, '', f.avatar));
        row.appendChild(el('span', '', f.name));
        list.appendChild(row);
    });
    box.appendChild(list);

    const cancel = el('button', 'btn-sm ghost', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', closeForward);

    send.addEventListener('click', async () => {
        send.disabled = true;
        send.textContent = 'Sending...';
        try {
            let r = {};
            for (const m of list0) {          // from old to new
                r = await postJSON('/api/messages/forward', { message_id: m.id, friend_ids: [...chosen] });
                if (!r.ok) break;
            }
            if (!r.ok) { alert(r.message || 'Could not forward.'); updateSend(); return; }
            closeForward();
            exitSelectMode();
            showToast('Forwarded', (list0.length > 1 ? list0.length + ' messages sent to ' : 'Sent to ') + r.count + (r.count === 1 ? ' friend' : ' friends'));
            loadMessages(false);
        } catch (err) { console.error(err); updateSend(); }
    });

    const actions = el('div', 'fwd-actions');
    actions.appendChild(cancel);
    actions.appendChild(send);
    box.appendChild(actions);

    overlay.appendChild(box);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeForward(); });
    document.body.appendChild(overlay);
}

// ---------- Reaction / Pin ----------
async function reactTo(msg, reaction) {
    try {
        const r = await postJSON('/api/messages/react', { message_id: msg.id, reaction });
        if (!r.ok) return alert(r.message || 'Could not react.');
        loadMessages(false);
    } catch (err) { console.error(err); }
}

async function togglePin(msg) {
    try {
        const r = await postJSON('/api/messages/pin', { message_id: msg.id, pin: !msg.pinned_at });
        if (!r.ok) return alert(r.message || 'Could not pin.');
        pinIndex = 0;
        loadMessages(false);
    } catch (err) { console.error(err); }
}

// reactions below the bubble: ❤️ 2  👍 1
function reactionPills(msg) {
    const groups = {};
    (msg.reactions || []).forEach(r => { (groups[r.reaction] = groups[r.reaction] || []).push(r.user_id); });
    const wrap = el('div', 'reactions');
    Object.keys(REACTION_EMOJI).forEach(key => {
        const users = groups[key];
        if (!users) return;
        const mine = users.includes(currentUser.id);
        const pill = el('button', 'react-pill' + (mine ? ' mine' : ''));
        pill.appendChild(emojiImg(REACTION_EMOJI[key]));
        if (users.length > 1) pill.appendChild(document.createTextNode(' ' + users.length));
        pill.type = 'button';
        pill.title = users.map(id => senderName(id)).join(', ');
        pill.addEventListener('click', (e) => { e.stopPropagation(); reactTo(msg, key); });
        wrap.appendChild(pill);
    });
    return wrap;
}

// ---------- Pinned bar (above the chat) ----------
let pinIndex = 0;

function renderPinnedBar() {
    const bar = $('pinnedBar');
    if (!bar) return;
    const pinned = pinnedList;                  // from the server, newest pin first (even for old messages)
    bar.innerHTML = '';
    if (!pinned.length) { bar.hidden = true; return; }
    bar.hidden = false;
    if (pinIndex >= pinned.length) pinIndex = 0;

    const m = pinned[pinIndex];
    const info = el('div', 'pinned-info');
    info.appendChild(el('strong', '', 'Pinned' + (pinned.length > 1 ? ' (' + (pinIndex + 1) + '/' + pinned.length + ')' : '')));
    const ps = el('span');
    appendRich(ps, shortText(previewText(m), 90));
    info.appendChild(ps);
    bar.appendChild(info);
    bar.title = pinned.length > 1 ? 'Click to see message, then next pin' : 'Click to see message';
    bar.onclick = () => {
        jumpToMessage(m.id);
        if (pinned.length > 1) { pinIndex = (pinIndex + 1) % pinned.length; renderPinnedBar(); }
    };
}

// ---------- Message search (inside the open chat) ----------
let searchOpen = false;
let searchQ = '';
let searchIds = [];             // from the server: ids of matching messages across the whole history
let searchPos = -1;
let searchTimer = null;
let searchReq = 0;

function openSearch() {
    searchOpen = true;
    $('searchBar').hidden = false;
    $('msgSearchInput').focus();
}

function closeSearch() {
    if (!$('searchBar')) return;
    searchOpen = false;
    searchQ = '';
    searchIds = [];
    searchPos = -1;
    clearTimeout(searchTimer);
    $('msgSearchInput').value = '';
    $('searchBar').hidden = true;
    applySearch();
}

function onSearchInput(value) {
    searchQ = value.trim();
    applySearch();                                  // highlight right away if the message is loaded
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runServerSearch, 350); // then search the whole history
}

// searches the whole conversation (old, not-yet-loaded messages too)
async function runServerSearch() {
    const q = searchQ;
    const my = ++searchReq;
    if (!q || !activeChat) { searchIds = []; searchPos = -1; updateSearchUI(); return; }
    const params = activeChat.isGroup ? { group: activeChat.id, q } : { user: activeChat.id, q };
    try {
        const data = await request('/api/messages/search?' + new URLSearchParams(params));
        if (my !== searchReq) return;               // a newer search has started
        searchIds = data.ids || [];
        searchPos = searchIds.length - 1;           // start from the newest match
        goToSearchHit();
    } catch (err) { console.error(err); }
}

async function goToSearchHit() {
    updateSearchUI();
    const id = searchIds[searchPos];
    if (!id) return;
    await jumpToMessage(id, true);
    markSearchCurrent();
}

function markSearchCurrent() {
    const box = $('messageContainer');
    box.querySelectorAll('.msg.search-current').forEach(b => b.classList.remove('search-current'));
    const id = searchIds[searchPos];
    const cur = id && box.querySelector('.msg[data-id="' + id + '"]');
    if (cur) cur.classList.add('search-current');
}

// highlight the matching text with <mark> (only what is on screen)
function applySearch() {
    const box = $('messageContainer');
    const q = searchQ.toLowerCase();
    box.querySelectorAll('.msg-text').forEach(span => {
        const raw = span.dataset.raw || '';
        const lower = raw.toLowerCase();
        const hit = q && lower.includes(q);
        if (!hit && !span.querySelector('mark')) return;            // nothing to change
        span.textContent = '';                                      // clear the old highlight
        if (!hit) { appendMessageText(span, raw); return; }
        let i = 0, at;
        while ((at = lower.indexOf(q, i)) !== -1) {
            appendRich(span, raw.slice(i, at));
            const mk = el('mark');
            appendRich(mk, raw.slice(at, at + q.length));
            span.appendChild(mk);
            i = at + q.length;
        }
        appendRich(span, raw.slice(i));
    });
    markSearchCurrent();
}

function updateSearchUI() {
    const count = $('msgSearchCount');
    if (!count) return;
    count.textContent = searchIds.length ? (searchPos + 1) + '/' + searchIds.length : (searchQ ? '0' : '');
}

function moveSearch(dir) {
    if (!searchIds.length) return;
    searchPos = (searchPos + dir + searchIds.length) % searchIds.length;
    goToSearchHit();
}

// ---------- Emoji picker ----------
const EMOJIS = ('😀 😃 😄 😁 😆 😅 😂 🤣 😊 😇 🙂 😉 😍 🥰 😘 😋 😜 🤪 😎 🤩 🥳 😏 😒 😔 ' +
    '😢 😭 😤 😡 🤯 😳 🥺 😱 🤔 🤗 🤭 😴 🙄 😬 🤝 👍 👎 👏 🙌 🙏 💪 👋 ✌️ 👌 ' +
    '❤️ 🧡 💛 💚 💙 💜 🖤 💔 💯 🔥 ✨ 🎉 🎂 🌹 ☕ 🍕 ⚽ 🏏 🌙 ⭐').split(' ');

function closeEmojiPanel() {
    const p = $('emojiPanel');
    if (p) p.hidden = true;
}

function toggleEmojiPanel(btn) {
    const panel = $('emojiPanel');
    if (!panel.hidden) { panel.hidden = true; return; }
    panel.hidden = false;
    const r = btn.getBoundingClientRect();
    const w = panel.offsetWidth, h = panel.offsetHeight;
    panel.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
    panel.style.top = Math.max(8, r.top - h - 8) + 'px';
}

// the emoji goes where the cursor is
function insertEmoji(emoji) {
    const input = $('messageInput');
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? input.value.length;
    input.value = input.value.slice(0, start) + emoji + input.value.slice(end);
    const pos = start + emoji.length;
    input.focus();
    input.setSelectionRange(pos, pos);
    onTypingInput();
}

// ---------- once on page load: search bar, pinned bar, emoji button ----------
function setupChatExtras() {
    const box = $('messageContainer');
    setupJumpButton();
    setupSelectClicks();
    setupSwipeReply();
    // older messages when scrolling up
    box.addEventListener('scroll', () => { if (box.scrollTop < 150) loadOlder(); }, { passive: true });

    // search bar
    const sb = el('div', 'search-bar');
    sb.id = 'searchBar';
    sb.hidden = true;
    const si = el('input');
    si.id = 'msgSearchInput';
    si.type = 'text';
    si.placeholder = 'Search in this chat...';
    si.autocomplete = 'off';
    const cnt = el('span', 'search-count');
    cnt.id = 'msgSearchCount';
    const up = el('button', 'icon-btn', '↑'); up.type = 'button'; up.title = 'Older';
    const down = el('button', 'icon-btn', '↓'); down.type = 'button'; down.title = 'Newer';
    const x = el('button', 'icon-btn', '✕'); x.type = 'button'; x.title = 'Close';
    si.addEventListener('input', () => onSearchInput(si.value));
    si.addEventListener('keydown', (e) => { if (e.key === 'Enter') moveSearch(e.shiftKey ? 1 : -1); });
    up.addEventListener('click', () => moveSearch(-1));
    down.addEventListener('click', () => moveSearch(1));
    x.addEventListener('click', closeSearch);
    [si, cnt, up, down, x].forEach(n => sb.appendChild(n));
    box.parentNode.insertBefore(sb, box);

    // pinned bar
    const pb = el('div', 'pinned-bar');
    pb.id = 'pinnedBar';
    pb.hidden = true;
    box.parentNode.insertBefore(pb, box);

    // 🔍 button in the header (before the call button)
    const actions = document.querySelector('.chat-actions');
    const sbtn = el('button', 'icon-btn');
    sbtn.type = 'button';
    sbtn.title = 'Search messages';
    sbtn.setAttribute('aria-label', 'Search messages');
    sbtn.appendChild(searchIcon());
    sbtn.addEventListener('click', () => (searchOpen ? closeSearch() : openSearch()));
    actions.insertBefore(sbtn, actions.firstChild);

    // ⋯ in the header (Profile / Remove / Block / Report), and clicking the name/photo = profile
    const hmore = el('button', 'icon-btn more-btn', '⋯');
    hmore.type = 'button';
    hmore.title = 'More';
    hmore.setAttribute('aria-label', 'More options');
    hmore.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!activeChat) return;
        if (activeChat.isGroup) openActionMenu(hmore, groupMenuItems());
        else openActionMenu(hmore, friendMenuItems(activeChat, 'friend').concat(chatOptionItems({ type: 'friend', f: activeChat }), [
            { label: '⏳ Disappearing messages', action: openChatTimer },
            { label: '🎨 Wallpaper', action: openWallpaper },
            { label: '⏰ Schedule message', action: openSchedule },
            { label: '📤 Export chat', action: exportChat }
        ]));
    });
    actions.appendChild(hmore);
    ['chatTitle', 'chatAvatar'].forEach(id => {
        const n = $(id);
        n.classList.add('clickable');
        n.title = 'View profile';
        n.addEventListener('click', () => {
            if (!activeChat) return;
            if (activeChat.isGroup) openGroupInfo(activeChat.id);
            else openProfile(activeChat.id);
        });
    });

    // 😊 button in the composer + emoji panel
    const composer = document.querySelector('.composer');
    const ebtn = el('button', 'emoji-btn');
    ebtn.appendChild(icon('smile'));
    ebtn.type = 'button';
    ebtn.title = 'Emoji';
    ebtn.setAttribute('aria-label', 'Emoji');
    ebtn.addEventListener('click', (e) => { e.stopPropagation(); toggleEmojiPanel(ebtn); });
    composer.insertBefore(ebtn, composer.firstChild);

    const panel = el('div', 'emoji-panel');
    panel.id = 'emojiPanel';
    panel.hidden = true;
    // two tabs at the top: Emoji / Sticker
    const tabs = el('div', 'emoji-tabs');
    const tE = el('button', 'chip active', '😊 Emoji');
    const tS = el('button', 'chip', '🧸 Stickers');
    tE.type = tS.type = 'button';
    tabs.appendChild(tE);
    tabs.appendChild(tS);
    panel.appendChild(tabs);
    const emojiGrid = el('div', 'emoji-grid');
    EMOJIS.forEach(emoji => {
        const b = el('button', 'emoji-item');
        b.appendChild(emojiImg(emoji));
        b.title = emoji;
        b.type = 'button';
        b.addEventListener('click', () => insertEmoji(emoji));
        emojiGrid.appendChild(b);
    });
    const stickerGrid = el('div', 'emoji-grid sticker-grid');
    stickerGrid.hidden = true;
    STICKERS.forEach(code => {
        const b = el('button', 'sticker-item');
        b.type = 'button';
        const img = el('img');
        img.src = '/assets/stickers/' + code + '.webp';
        img.alt = 'sticker';
        img.loading = 'lazy';
        b.appendChild(img);
        b.addEventListener('click', () => { closeEmojiPanel(); sendSticker(code); });
        stickerGrid.appendChild(b);
    });
    panel.appendChild(emojiGrid);
    panel.appendChild(stickerGrid);
    tE.addEventListener('click', () => { tE.classList.add('active'); tS.classList.remove('active'); emojiGrid.hidden = false; stickerGrid.hidden = true; });
    tS.addEventListener('click', () => { tS.classList.add('active'); tE.classList.remove('active'); emojiGrid.hidden = true; stickerGrid.hidden = false; });
    panel.addEventListener('click', (e) => e.stopPropagation());
    document.body.appendChild(panel);
    document.addEventListener('click', closeEmojiPanel);

    setupFileSharing();     // 📎 🎤 drag & drop, upload progress
}

// on phones, move the moon/sun button from the bottom menu up next to the "Chats" title
function placeThemeToggle() {
    const btn = $('theme-toggle');
    if (!btn) return;
    const mobile = matchMedia('(max-width: 900px)').matches;
    const target = mobile ? document.querySelector('.pane-head') : document.querySelector('.sidebar .brand');
    if (target && btn.parentElement !== target) target.appendChild(btn);
}

// =====================================================
// DHAP 3: @username, bio, link, Favorites, QR code + Digital card, Demo
// =====================================================
let chatFilter = 'all';

function linkLabel(url) {
    try {
        const h = new URL(url).hostname.replace(/^www\./, '');
        const known = { 'github.com': 'GitHub', 'facebook.com': 'Facebook', 'linkedin.com': 'LinkedIn', 'instagram.com': 'Instagram', 'x.com': 'X', 'twitter.com': 'X', 'youtube.com': 'YouTube', 'behance.net': 'Behance', 'dribbble.com': 'Dribbble' };
        return known[h] || h;
    } catch (e) { return url; }
}
function profileLinks(links) {
    const wrap = el('div', 'profile-links');
    links.forEach(u => {
        const a = el('a', 'profile-link');
        a.href = u;
        a.target = '_blank';
        a.rel = 'noopener noreferrer nofollow';
        a.appendChild(icon(/github|facebook|linkedin|instagram|x\.com|twitter|youtube/.test(u) ? 'link' : 'globe'));
        a.appendChild(document.createTextNode(linkLabel(u)));
        wrap.appendChild(a);
    });
    return wrap;
}

// your username, bio, links, whether it is the demo (from the server after login)
async function loadMyExtras() {
    try {
        const d = await request('/api/users/me');
        if (!d || !d.user) return;
        Object.assign(currentUser, { username: d.user.username, bio: d.user.bio || '', links: d.user.links || [], is_demo: !!d.user.is_demo });
        localStorage.setItem('user', JSON.stringify(currentUser));
        if (d.is_admin) isAdminUser = true;
        if (currentUser.is_demo) showDemoBanner();
        if (activeTab === 'profile') renderPane();
    } catch (e) {}
}

function showDemoBanner() {
    if ($('demoBanner')) return;
    if (sessionStorage.getItem('tf_demo_hide')) return;
    const b = el('div', 'demo-banner');
    b.id = 'demoBanner';
    b.appendChild(el('span', '', 'Demo account · chats reset daily.'));
    const a = el('a', '', 'Create your own account');
    a.href = 'register.html';
    a.addEventListener('click', async (e) => { e.preventDefault(); await logout(); });
    b.appendChild(a);
    const x = iconBtn('icon-btn demo-x', 'x', 'Hide');
    x.addEventListener('click', () => { sessionStorage.setItem('tf_demo_hide', '1'); b.remove(); });
    b.appendChild(x);
    document.body.appendChild(b);
}

// opened from a QR / share link: dashboard.html#u=username -> that profile
async function openFromHash() {
    const m = location.hash.match(/^#u=([a-zA-Z0-9_.]{1,30})$/);
    if (!m) return;
    history.replaceState(null, '', location.pathname);
    try {
        const d = await request('/api/users/by-username/' + encodeURIComponent(m[1]));
        if (d && d.id) openProfile(d.id); else showToast('Profile', 'No user with @' + m[1]);
    } catch (e) {}
}

function profileUrl() { return location.origin + '/u/' + (currentUser.username || ''); }

// ---------- QR code + Digital card ----------
async function openShareCard() {
    if (!currentUser.username) await loadMyExtras();
    const box = openModal('Share your profile');
    const body = el('div', 'share-card-wrap');
    box.appendChild(body);
    const card = el('div', 'digital-card');
    const left = el('div', 'dc-left');
    left.appendChild(makeAvatar(currentUser.name, 'xl', currentUser.avatar));
    left.appendChild(el('strong', 'dc-name', currentUser.name));
    left.appendChild(el('span', 'dc-user', '@' + (currentUser.username || '')));
    if (currentUser.bio) left.appendChild(el('p', 'dc-bio', currentUser.bio));
    card.appendChild(left);
    const qr = el('div', 'dc-qr');
    card.appendChild(qr);
    body.appendChild(card);
    body.appendChild(el('small', 'muted-note center-note', 'Friends can scan this with their phone camera to open your profile on TalkFav.'));
    if (await loadQrLib()) new window.QRCode(qr, { text: profileUrl(), width: 150, height: 150, colorDark: '#0B3D2E', colorLight: '#ffffff', correctLevel: window.QRCode.CorrectLevel.M });
    else qr.appendChild(el('small', 'muted-note', 'QR unavailable'));

    const row = el('div', 'share-actions');
    const mk = (name, label, fn) => { const b = el('button', 'btn-soft'); b.type = 'button'; b.appendChild(icon(name)); b.appendChild(document.createTextNode(label)); b.addEventListener('click', fn); row.appendChild(b); return b; };
    mk('copy', 'Copy link', () => { navigator.clipboard && navigator.clipboard.writeText(profileUrl()); showToast('Profile link', 'Copied'); });
    mk('download', 'Download card', () => downloadCard(qr));
    if (navigator.share) mk('share', 'Share', () => navigator.share({ title: currentUser.name + ' on TalkFav', text: 'Add me on TalkFav: @' + currentUser.username, url: profileUrl() }).catch(() => {}));
    mk('scan', 'Scan a QR', openQrScanner);
    body.appendChild(row);
}

// the card is drawn as an image (PNG)
function downloadCard(qrBox) {
    const W = 1000, H = 560, c = document.createElement('canvas');
    c.width = W; c.height = H;
    const x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0E8F5B'); g.addColorStop(.5, '#12B07A'); g.addColorStop(1, '#0D9C94');
    x.fillStyle = g;
    x.beginPath(); x.roundRect(0, 0, W, H, 40); x.fill();
    x.fillStyle = 'rgba(255,255,255,.12)';
    x.beginPath(); x.arc(W - 60, 40, 220, 0, Math.PI * 2); x.fill();
    const finish = () => {
        x.fillStyle = '#fff';
        x.font = '800 54px "Bricolage Grotesque", "Segoe UI", sans-serif';
        x.fillText(currentUser.name.slice(0, 22), 70, 300);
        x.font = '600 32px "DM Sans", "Segoe UI", sans-serif';
        x.fillStyle = 'rgba(255,255,255,.9)';
        x.fillText('@' + (currentUser.username || ''), 70, 350);
        if (currentUser.bio) {
            x.font = '400 26px "DM Sans", "Segoe UI", sans-serif';
            const words = currentUser.bio.split(/\s+/); let line = '', y = 405;
            for (const w of words) {
                if (x.measureText(line + w).width > 520) { x.fillText(line, 70, y); line = ''; y += 36; if (y > 480) break; }
                line += w + ' ';
            }
            if (y <= 480) x.fillText(line, 70, y);
        }
        x.font = '800 30px "Bricolage Grotesque", "Segoe UI", sans-serif';
        x.fillStyle = '#fff';
        x.fillText('TalkFav', 70, 520);
        // QR in a white box
        x.fillStyle = '#fff';
        x.beginPath(); x.roundRect(650, 140, 290, 290, 28); x.fill();
        const q = qrBox.querySelector('canvas') || qrBox.querySelector('img');
        if (q) x.drawImage(q, 675, 165, 240, 240);
        x.fillStyle = 'rgba(255,255,255,.9)';
        x.font = '500 22px "DM Sans", "Segoe UI", sans-serif';
        x.fillText('Scan to add me', 715, 470);
        const a = document.createElement('a');
        a.href = c.toDataURL('image/png');
        a.download = 'talkfav-' + (currentUser.username || 'card') + '.png';
        a.click();
    };
    // the photo (if any), cut into a circle
    const cx = 140, cy = 160, r = 70;
    x.fillStyle = 'rgba(255,255,255,.25)';
    x.beginPath(); x.arc(cx, cy, r + 6, 0, Math.PI * 2); x.fill();
    if (currentUser.avatar) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => { x.save(); x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.clip(); x.drawImage(img, cx - r, cy - r, r * 2, r * 2); x.restore(); finish(); };
        img.onerror = () => { drawInitial(); finish(); };
        img.src = currentUser.avatar;
    } else { drawInitial(); finish(); }
    function drawInitial() {
        x.fillStyle = '#fff';
        x.beginPath(); x.arc(cx, cy, r, 0, Math.PI * 2); x.fill();
        x.fillStyle = '#0E8F5B';
        x.font = '800 64px "Bricolage Grotesque", "Segoe UI", sans-serif';
        x.textAlign = 'center'; x.textBaseline = 'middle';
        x.fillText(currentUser.name.charAt(0).toUpperCase(), cx, cy + 4);
        x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    }
}

// in-app QR scan (camera) - where the browser provides BarcodeDetector
async function openQrScanner() {
    if (!('BarcodeDetector' in window)) {
        alert('Your browser can\u2019t scan inside the app. Open your phone camera and point it at the QR code instead — it will open the profile.');
        return;
    }
    const box = openModal('Scan a QR code');
    const video = el('video', 'qr-video');
    video.playsInline = true;
    video.muted = true;
    box.appendChild(video);
    box.appendChild(el('small', 'muted-note center-note', 'Point your camera at a TalkFav QR code.'));
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }); }
    catch (e) { closeModal(); alert('Camera permission is needed to scan.'); return; }
    video.srcObject = stream;
    await video.play().catch(() => {});
    const det = new window.BarcodeDetector({ formats: ['qr_code'] });
    const stop = () => stream.getTracks().forEach(t => t.stop());
    const tick = async () => {
        if (!$('modalOverlay')) { stop(); return; }
        try {
            const codes = await det.detect(video);
            const hit = codes.map(c => c.rawValue).find(v => /\/u\/[a-zA-Z0-9_.]+/.test(v));
            if (hit) {
                stop(); closeModal();
                const u = hit.match(/\/u\/([a-zA-Z0-9_.]+)/)[1];
                const d = await request('/api/users/by-username/' + encodeURIComponent(u)).catch(() => ({}));
                if (d.id) openProfile(d.id); else alert('No user with @' + u);
                return;
            }
        } catch (e) {}
        setTimeout(tick, 350);
    };
    tick();
}

// =====================================================
// SWIPE TO REPLY (like WhatsApp: drag a message to the right and let go to reply)
// =====================================================
function setupSwipeReply() {
    const box = $('messageContainer');
    const LIMIT = 80, TRIGGER = 56;            // how far it can be dragged, and how far triggers Reply
    let s = null;                              // { bubble, msg, x0, y0, dx, mode, hint, buzzed }

    const reset = () => {
        if (!s) return;
        const { bubble, hint } = s;
        bubble.style.transition = 'transform .22s ease';
        bubble.style.transform = '';
        if (hint) { hint.style.transition = 'opacity .2s'; hint.style.opacity = '0'; setTimeout(() => hint.remove(), 220); }
        setTimeout(() => { bubble.style.transition = ''; }, 230);
        s = null;
    };

    box.addEventListener('touchstart', (e) => {
        if (selectMode || e.touches.length !== 1) return;
        const bubble = e.target.closest('.msg[data-id]');
        if (!bubble || e.target.closest('audio, video, input, button.poll-opt')) return;
        const msg = currentMsgs.find(m => m.id === Number(bubble.dataset.id));
        if (!msg || msg.deleted_at || msg.is_system) return;
        const t = e.touches[0];
        s = { bubble, msg, x0: t.clientX, y0: t.clientY, dx: 0, mode: null, hint: null, buzzed: false };
    }, { passive: true });

    box.addEventListener('touchmove', (e) => {
        if (!s) return;
        const t = e.touches[0];
        const dx = t.clientX - s.x0, dy = t.clientY - s.y0;
        if (!s.mode) {
            if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { s = null; return; }      // scroll up and down
            if (dx > 12 && dx > Math.abs(dy) * 1.4) {
                s.mode = 'swipe';
                s.hint = el('span', 'swipe-hint');
                s.hint.appendChild(icon('reply'));
                s.bubble.appendChild(s.hint);
            } else return;
        }
        e.preventDefault();                        // no page scroll / long-press menu while dragging
        s.dx = Math.max(0, Math.min(dx * 0.75, LIMIT));
        s.bubble.style.transform = 'translateX(' + s.dx + 'px)';
        const p = Math.min(s.dx / TRIGGER, 1);
        s.hint.style.opacity = String(p);
        s.hint.style.transform = 'translateY(-50%) scale(' + (0.6 + p * 0.4) + ')';
        if (p >= 1 && !s.buzzed) { s.buzzed = true; s.hint.classList.add('ready'); if (navigator.vibrate) navigator.vibrate(12); }
        if (p < 1 && s.buzzed) { s.buzzed = false; s.hint.classList.remove('ready'); }
    }, { passive: false });

    const end = () => {
        if (!s) return;
        const go = s.mode === 'swipe' && s.dx >= TRIGGER ? s.msg : null;
        reset();
        if (go) { startReply(go); }
    };
    box.addEventListener('touchend', end);
    box.addEventListener('touchcancel', reset);
}

// =====================================================
// STEP 2: Draft, Unread divider, Jump to latest, select many messages, multi-line
// =====================================================
let openUnreadCount = 0, unreadDividerId = null, unreadDividerCount = 0, pendingDividerScroll = false;
let newWhileAway = 0;
let selectMode = false;
const selectedIds = new Set();

// ---------- the text box grows by itself (up to 6 lines) ----------
function autoGrowInput() {
    const ta = $('messageInput');
    if (!ta || ta.tagName !== 'TEXTAREA') return;
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 150) + 'px';
    ta.style.overflowY = ta.scrollHeight > 150 ? 'auto' : 'hidden';
}

// ---------- Draft (written but not sent) ----------
function readDrafts() { try { return JSON.parse(localStorage.getItem('tf_drafts') || '{}'); } catch (e) { return {}; } }
function writeDrafts(d) { try { localStorage.setItem('tf_drafts', JSON.stringify(d)); } catch (e) {} }
function saveDraftNow(key) {
    if (!key) return;
    const text = $('messageInput').value;
    const d = readDrafts();
    if (text.trim()) d[key] = text.slice(0, 4000); else delete d[key];
    writeDrafts(d);
    if (activeTab === 'chats' && redrawChats) redrawChats();
}
let draftTimer = null;
function saveDraftSoon() {
    if (!activeChat || (composeMode && composeMode.type === 'edit')) return;
    const key = chatKey(activeChat);
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => saveDraftNow(key), 600);
}
function clearDraft(key) {
    const d = readDrafts();
    if (key in d) { delete d[key]; writeDrafts(d); if (activeTab === 'chats' && redrawChats) redrawChats(); }
}
function restoreDraft() {
    const input = $('messageInput');
    if (!input || !activeChat) return;
    input.value = readDrafts()[chatKey(activeChat)] || '';
    autoGrowInput();
}
function draftFor(key) { return readDrafts()[key] || ''; }
// also save it before the page closes
window.addEventListener('beforeunload', () => { if (activeChat && !(composeMode && composeMode.type === 'edit')) saveDraftNow(chatKey(activeChat)); });

// ---------- Jump to latest ----------
function isNearBottom() {
    const box = $('messageContainer');
    return box.scrollHeight - box.scrollTop - box.clientHeight < 120;
}
function updateJumpButton() {
    const btn = $('jumpLatest');
    if (!btn) return;
    const box = $('messageContainer');
    const far = box.scrollHeight - box.scrollTop - box.clientHeight > 400;
    if (!far) newWhileAway = 0;
    btn.hidden = !far && !newWhileAway;
    const badge = btn.querySelector('b');
    badge.hidden = !newWhileAway;
    badge.textContent = newWhileAway > 99 ? '99+' : String(newWhileAway);
}
function setupJumpButton() {
    const btn = el('button', 'jump-latest');
    btn.id = 'jumpLatest';
    btn.type = 'button';
    btn.title = 'Jump to latest';
    btn.setAttribute('aria-label', 'Jump to latest message');
    btn.hidden = true;
    btn.appendChild(icon('down'));
    btn.appendChild(el('b'));
    btn.addEventListener('click', () => {
        const box = $('messageContainer');
        box.scrollTo({ top: box.scrollHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        newWhileAway = 0;
        updateJumpButton();
    });
    $('chatSection').appendChild(btn);
    $('messageContainer').addEventListener('scroll', updateJumpButton, { passive: true });
}

// ---------- select many messages at once ----------
function startSelect(msg) {
    selectMode = true;
    selectedIds.clear();
    if (msg) selectedIds.add(msg.id);
    $('chatSection').classList.add('select-mode');
    updateSelectBar();
    renderMessages('keep-scroll');
}
function exitSelectMode() {
    if (!selectMode) return;
    selectMode = false;
    selectedIds.clear();
    const sec = $('chatSection');
    if (sec) sec.classList.remove('select-mode');
    if ($('selectBar')) $('selectBar').hidden = true;
    if (activeChat) renderMessages('keep-scroll');
}
function selectedMsgs() {
    return currentMsgs.filter(m => selectedIds.has(m.id));
}
function updateSelectBar() {
    let bar = $('selectBar');
    if (!bar) {
        bar = el('div', 'select-bar');
        bar.id = 'selectBar';
        const close = iconBtn('icon-btn', 'x', 'Cancel selection');
        close.addEventListener('click', exitSelectMode);
        bar.appendChild(close);
        bar.appendChild(el('strong', 'sel-count'));
        const acts = el('div', 'sel-actions');
        const mk = (name, label, fn, cls) => { const b = iconBtn('icon-btn sel-btn' + (cls ? ' ' + cls : ''), name, label); b.addEventListener('click', fn); acts.appendChild(b); return b; };
        mk('copy', 'Copy', copySelected);
        mk('forward', 'Forward', () => {
            const list = selectedMsgs().filter(m => !m.deleted_at && !m.is_system);
            if (!list.length) return alert('Pick at least one message to forward.');
            openForward(list);
        });
        mk('trash', 'Delete for me', deleteSelected, 'danger');
        bar.appendChild(acts);
        const composer = document.querySelector('.composer');
        composer.parentNode.insertBefore(bar, composer);
    }
    bar.hidden = !selectMode;
    const n = selectedIds.size;
    bar.querySelector('.sel-count').textContent = n + ' selected';
    bar.querySelectorAll('.sel-btn').forEach(b => { b.disabled = n === 0; });
}
function copySelected() {
    const lines = selectedMsgs().filter(m => !m.deleted_at && (m.message || m.attachment_url))
        .map(m => m.message || previewText(m));
    if (!lines.length) return;
    const text = lines.join('\n');
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(
        () => showToast('Copied', lines.length + (lines.length === 1 ? ' message' : ' messages')),
        () => alert('Could not copy.'));
    exitSelectMode();
}
async function deleteSelected() {
    const list = selectedMsgs();
    if (!list.length) return;
    if (!confirm('Delete ' + list.length + (list.length === 1 ? ' message' : ' messages') + ' for you? Others will still see them.')) return;
    for (const m of list) { await postJSON('/api/messages/delete-for-me', { message_id: m.id }).catch(() => {}); }
    exitSelectMode();
    loadMessages(false);
    showToast('Deleted', list.length + (list.length === 1 ? ' message' : ' messages') + ' removed for you');
}
// in select mode, clicking a bubble = select / unselect
function setupSelectClicks() {
    $('messageContainer').addEventListener('click', (e) => {
        if (!selectMode) return;
        const b = e.target.closest('.msg[data-id]');
        if (!b) return;
        e.preventDefault();
        e.stopPropagation();
        const id = Number(b.dataset.id);
        if (selectedIds.has(id)) selectedIds.delete(id); else selectedIds.add(id);
        b.classList.toggle('selected', selectedIds.has(id));
        updateSelectBar();
    }, true);
}

// =====================================================
// TWO-STEP VERIFICATION (Settings > Privacy & security)
// =====================================================
function loadQrLib() {
    if (window.QRCode) return Promise.resolve(true);
    return new Promise(resolve => {
        const sc = document.createElement('script');
        sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
        sc.onload = () => resolve(!!window.QRCode);
        sc.onerror = () => resolve(false);
        document.head.appendChild(sc);
    });
}

function showBackupCodes(box, codes) {
    box.innerHTML = '';
    box.appendChild(el('p', 'muted-note', 'Save these backup codes somewhere safe. Each one works once if you lose your phone. They will not be shown again.'));
    const grid = el('div', 'backup-codes');
    codes.forEach(c => grid.appendChild(el('code', '', c)));
    box.appendChild(grid);
    const row = el('div', 'fwd-actions');
    const copy = el('button', 'btn-sm ghost', 'Copy');
    copy.type = 'button';
    copy.addEventListener('click', () => { navigator.clipboard && navigator.clipboard.writeText(codes.join('\n')); showToast('Backup codes', 'Copied'); });
    const dl = el('button', 'btn-sm ghost', 'Download');
    dl.type = 'button';
    dl.addEventListener('click', () => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['TalkFav backup codes\n\n' + codes.join('\n') + '\n'], { type: 'text/plain' }));
        a.download = 'talkfav-backup-codes.txt';
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 3000);
    });
    const done = el('button', 'btn-sm', 'Done');
    done.type = 'button';
    done.addEventListener('click', () => { closeModal(); if (activeTab === 'settings') renderPane(); });
    row.appendChild(copy); row.appendChild(dl); row.appendChild(done);
    box.appendChild(row);
}

async function open2FA() {
    const box = openModal('Two-step verification');
    const body = el('div', 'group-form');
    body.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(body);
    let st = {};
    try { st = await request('/api/2fa/status'); } catch (e) {}
    if (!$('modalOverlay')) return;
    body.innerHTML = '';
    const codeInput = (ph) => { const i = el('input', 'picker-search tf-code'); i.type = 'text'; i.inputMode = 'numeric'; i.maxLength = 6; i.placeholder = ph || '6-digit code'; i.autocomplete = 'one-time-code'; return i; };

    if (!st.enabled) {
        body.appendChild(el('p', '', 'Add an extra lock: after your password, TalkFav will ask for a code from an authenticator app on your phone.'));
        const start = el('button', 'btn-sm', 'Set up');
        start.type = 'button';
        body.appendChild(start);
        start.addEventListener('click', async () => {
            start.disabled = true;
            const r = await postJSON('/api/2fa/setup', {}).catch(() => ({}));
            if (!r.secret) { alert(r.message || 'Could not start.'); start.disabled = false; return; }
            body.innerHTML = '';
            body.appendChild(el('p', '', '1. Install Google Authenticator or Microsoft Authenticator on your phone.'));
            body.appendChild(el('p', '', '2. In the app, tap + and scan this QR code:'));
            const qr = el('div', 'tf-qr');
            body.appendChild(qr);
            if (await loadQrLib()) new window.QRCode(qr, { text: r.otpauth, width: 180, height: 180, colorDark: '#0B3D2E', colorLight: '#ffffff' });
            else qr.appendChild(el('small', 'muted-note', 'Could not load the QR code. Use the key below.'));
            body.appendChild(el('small', 'muted-note', 'Can\u2019t scan? Enter this key in the app:'));
            body.appendChild(el('code', 'tf-secret', r.secret.replace(/(.{4})/g, '$1 ').trim()));
            body.appendChild(el('p', '', '3. Enter the 6-digit code the app shows:'));
            const inp = codeInput();
            body.appendChild(inp);
            const go = el('button', 'btn-sm', 'Turn on');
            go.type = 'button';
            body.appendChild(go);
            inp.focus();
            go.addEventListener('click', async () => {
                go.disabled = true;
                const e = await postJSON('/api/2fa/enable', { code: inp.value.trim() }).catch(() => ({}));
                go.disabled = false;
                if (!e.ok) { alert(e.message || 'Wrong code.'); inp.select(); return; }
                showToast('Two-step verification', 'On');
                showBackupCodes(body, e.backup_codes);
            });
        });
        return;
    }

    body.appendChild(el('p', '', 'Two-step verification is on. You need a code from your authenticator app when you log in on a new device.'));
    body.appendChild(el('small', 'muted-note', 'Backup codes left: ' + st.backup_left));
    const inp = codeInput('Code from your app');
    body.appendChild(inp);
    const row = el('div', 'fwd-actions');
    const newCodes = el('button', 'btn-sm ghost', 'New backup codes');
    newCodes.type = 'button';
    newCodes.addEventListener('click', async () => {
        const r = await postJSON('/api/2fa/backup', { code: inp.value.trim() }).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Enter the code from your app first.'); return; }
        showBackupCodes(body, r.backup_codes);
    });
    const off = el('button', 'btn-sm danger', 'Turn off');
    off.type = 'button';
    off.addEventListener('click', async () => {
        let payload = { code: inp.value.trim() };
        if (!payload.code) {
            const pw = prompt('Enter a code from your app, or your password, to turn this off:');
            if (!pw) return;
            payload = /^\d{6}$/.test(pw) ? { code: pw } : { password: pw };
        }
        if (!confirm('Turn off two-step verification?')) return;
        const r = await postJSON('/api/2fa/disable', payload).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not turn off.'); return; }
        closeModal();
        showToast('Two-step verification', 'Off');
        if (activeTab === 'settings') renderPane();
    });
    row.appendChild(newCodes); row.appendChild(off);
    body.appendChild(row);
}

// =====================================================
// SEND BROWSER ERRORS TO THE SERVER (visible in the Admin panel)
// =====================================================
(function reportErrors() {
    let sent = 0;
    const send = (message, stack) => {
        if (sent >= 5 || !message) return;                // no more than 5 per page
        sent++;
        try {
            fetch(API + '/api/logs/client', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + ((currentUser && currentUser.token) || '') },
                body: JSON.stringify({ message: String(message).slice(0, 500), stack: String(stack || '').slice(0, 2000), path: location.pathname })
            }).catch(() => {});
        } catch (e) {}
    };
    window.addEventListener('error', (e) => send(e.message, e.error && e.error.stack));
    window.addEventListener('unhandledrejection', (e) => { const r = e.reason || {}; send(r.message || String(r), r.stack); });
})();

// =====================================================
// SETTINGS (like WhatsApp / Telegram: a list -> details inside)
// =====================================================
let settingsSection = null;
let isAdminUser = null;

// this device's own preferences (kept in the browser)
const prefs = {
    get sound() { return localStorage.getItem('tf_sound') !== '0'; },
    set sound(v) { localStorage.setItem('tf_sound', v ? '1' : '0'); },
    get enterSend() { return localStorage.getItem('tf_enter') !== '0'; },
    set enterSend(v) { localStorage.setItem('tf_enter', v ? '1' : '0'); },
    get textSize() { return localStorage.getItem('tf_textsize') || 'm'; },
    set textSize(v) { localStorage.setItem('tf_textsize', v); applyTextSize(); },
    get themeMode() { return localStorage.getItem('tf_theme_mode') || localStorage.getItem('theme') || 'light'; },
    set themeMode(v) { localStorage.setItem('tf_theme_mode', v); applyThemeMode(); }
};

function applyTextSize() {
    document.body.classList.remove('text-s', 'text-m', 'text-l');
    document.body.classList.add('text-' + prefs.textSize);
}
const systemDark = matchMedia('(prefers-color-scheme: dark)');
function applyThemeMode() {
    const mode = prefs.themeMode;
    const theme = mode === 'system' ? (systemDark.matches ? 'dark' : 'light') : mode;
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) {}
    const holder = document.getElementById('theme-icon');
    if (holder) { holder.innerHTML = ''; holder.appendChild(icon(theme === 'dark' ? 'sun' : 'moon')); }
}
systemDark.addEventListener('change', () => { if (prefs.themeMode === 'system') applyThemeMode(); });
applyTextSize();
if (prefs.themeMode === 'system') applyThemeMode();
// pressing the moon/sun button at the top switches away from "System"
document.getElementById('theme-toggle') && document.getElementById('theme-toggle').addEventListener('click', () => {
    localStorage.setItem('tf_theme_mode', document.documentElement.getAttribute('data-theme'));
});

const SETTINGS_SECTIONS = [
    { key: 'account', icon: 'user', title: 'Account', sub: 'Name, phone, country, photo' },
    { key: 'privacy', icon: 'lock', title: 'Privacy & security', sub: 'Last seen, read receipts, password, blocked' },
    { key: 'notifications', icon: 'bell', title: 'Notifications', sub: 'Push notifications, message sound' },
    { key: 'chats', icon: 'chat', title: 'Chats', sub: 'Theme, text size, wallpaper' },
    { key: 'app', icon: 'phone', title: 'App', sub: 'Install TalkFav, about' },
    { key: 'admin', icon: 'shield', title: 'Admin panel', sub: 'Reports, users, statistics', admin: true }
];

function renderSettings(body) {
    if (!settingsSection) return renderSettingsList(body);
    const sec = SETTINGS_SECTIONS.find(x => x.key === settingsSection) || { title: 'Settings' };
    const head = el('div', 'set-head');
    const back = iconBtn('icon-btn', 'back', 'Back to settings');
    back.addEventListener('click', () => { settingsSection = null; renderPane(); });
    head.appendChild(back);
    head.appendChild(el('h3', '', sec.title));
    body.appendChild(head);
    const box = el('div', 'set-body');
    body.appendChild(box);
    ({ account: setAccount, privacy: setPrivacy, notifications: setNotifications, chats: setChats, app: setApp, admin: setAdmin }[settingsSection] || (() => {}))(box);
}

function renderSettingsList(body) {
    // my own small card at the top
    const me = el('button', 'set-me');
    me.type = 'button';
    me.appendChild(makeAvatar(currentUser.name, '', currentUser.avatar));
    const info = el('span', 'set-me-info');
    info.appendChild(el('strong', '', currentUser.name));
    info.appendChild(el('small', '', currentUser.email || ''));
    me.appendChild(info);
    me.appendChild(icon('chevron', 'set-chev'));
    me.addEventListener('click', () => switchTab('profile'));
    body.appendChild(me);

    const list = el('div', 'set-list');
    SETTINGS_SECTIONS.forEach(sec => {
        const row = settingsRow(sec.icon, sec.title, sec.sub, () => { settingsSection = sec.key; renderPane(); });
        if (sec.admin) {
            row.hidden = isAdminUser !== true;
            if (isAdminUser === null) request('/api/users/me').then(d => { isAdminUser = !!(d && d.is_admin); row.hidden = !isAdminUser; }).catch(() => {});
        }
        list.appendChild(row);
    });
    body.appendChild(list);

    const danger = el('div', 'set-list');
    danger.appendChild(settingsRow('logout', 'Log out', '', logout, 'danger'));
    danger.appendChild(settingsRow('trash', 'Delete account', 'Permanently remove your account', openDeleteAccount, 'danger'));
    body.appendChild(danger);
}

function settingsRow(iconName, title, sub, onClick, cls) {
    const row = el('button', 'set-row' + (cls ? ' ' + cls : ''));
    row.type = 'button';
    row.appendChild(el('span', 'set-ico')).appendChild(icon(iconName));
    const t = el('span', 'set-text');
    t.appendChild(el('strong', '', title));
    if (sub) t.appendChild(el('small', '', sub));
    row.appendChild(t);
    if (cls !== 'danger') row.appendChild(icon('chevron', 'set-chev'));
    row.addEventListener('click', onClick);
    return row;
}

function setSwitch(label, sub, checked, onChange) {
    const row = el('label', 'privacy-row');
    const info = el('span', 'privacy-info');
    info.appendChild(el('strong', '', label));
    if (sub) info.appendChild(el('small', '', sub));
    row.appendChild(info);
    const cb = el('input', 'switch');
    cb.type = 'checkbox';
    cb.checked = checked;
    cb.addEventListener('change', () => onChange(cb.checked, cb));
    row.appendChild(cb);
    return row;
}

function segmented(label, options, value, onPick) {
    const wrap = el('div', 'set-field');
    wrap.appendChild(el('strong', 'set-label', label));
    const seg = el('div', 'segmented');
    seg.setAttribute('role', 'radiogroup');
    seg.setAttribute('aria-label', label);
    options.forEach(([v, text]) => {
        const b = el('button', 'seg' + (v === value ? ' on' : ''), text);
        b.type = 'button';
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', String(v === value));
        b.addEventListener('click', () => {
            seg.querySelectorAll('.seg').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', String(x === b)); });
            onPick(v);
        });
        seg.appendChild(b);
    });
    wrap.appendChild(seg);
    return wrap;
}

// ---------- sections ----------
function setAccount(box) {
    const rows = el('div', 'info-rows');
    [['Name', currentUser.name], ['Email', currentUser.email], ['Phone', currentUser.phone || '—'], ['Country', currentUser.country || '—']].forEach(([k, v]) => {
        const r = el('div', 'info-row');
        r.appendChild(el('span', '', k));
        r.appendChild(el('b', '', v));
        rows.appendChild(r);
    });
    box.appendChild(rows);
    const list = el('div', 'set-list');
    list.appendChild(settingsRow('pencil', 'Edit name, phone and country', '', openEditProfile));
    list.appendChild(settingsRow('image', 'Profile photo and cover', 'Change them on your profile', () => switchTab('profile')));
    box.appendChild(list);
}

async function setPrivacy(box) {
    const form = el('div', 'privacy-form');
    form.appendChild(el('small', 'muted-note', 'Loading...'));
    box.appendChild(form);
    let data = {};
    try { data = await request('/api/users/privacy'); } catch (e) {}
    if (!box.isConnected) return;
    form.innerHTML = '';
    const p = data.privacy || {};
    const save = async (change, revert) => {
        const r = await postJSON('/api/users/privacy', change).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not save.'); revert(); return; }
        showToast('Privacy', 'Saved');
    };
    form.appendChild(setSwitch('Show when I\u2019m online', 'Friends see a green dot when you are online.', !p.hide_online,
        (on, cb) => save({ hide_online: !on }, () => { cb.checked = !on; })));
    form.appendChild(setSwitch('Show my last seen', 'Friends see "Last seen 5 min ago".', !p.hide_last_seen,
        (on, cb) => save({ hide_last_seen: !on }, () => { cb.checked = !on; })));
    form.appendChild(setSwitch('Read receipts', 'If you turn this off, you also won\u2019t see when others read your messages.', p.read_receipts !== false,
        (on, cb) => save({ read_receipts: on }, () => { cb.checked = !on; })));
    form.appendChild(segmented('Who can see my profile photo', [['everyone', 'Everyone'], ['friends', 'Only friends']], p.avatar_visibility || 'everyone',
        (v) => save({ avatar_visibility: v }, () => {})));

    const sec = el('div', 'set-list');
    const tfRow = settingsRow('shield', 'Two-step verification', 'Checking...', open2FA);
    sec.appendChild(tfRow);
    sec.appendChild(settingsRow('key', 'Change password', '', openChangePassword));
    sec.appendChild(settingsRow('devices', 'Active sessions', 'Devices where you are logged in', openSessions));
    box.appendChild(sec);
    let tf = {};
    try { tf = await request('/api/2fa/status'); } catch (e) {}
    const small = tfRow.querySelector('.set-text small');
    if (small) small.textContent = tf.enabled ? 'On · code needed when you log in' : 'Off · add an extra lock to your account';
    const alerts = el('div', 'privacy-form');
    alerts.appendChild(setSwitch('Login alerts', 'Email and notify me when my account is used on a new device.', tf.login_alerts !== false, async (on, cb) => {
        const r = await postJSON('/api/users/login-alerts', { on }).catch(() => ({}));
        if (!r.ok) { cb.checked = !on; alert('Could not save.'); } else showToast('Login alerts', on ? 'On' : 'Off');
    }));
    box.insertBefore(alerts, sec.nextSibling);

    const blocked = el('div', 'blocked-box');
    blocked.appendChild(el('div', 'count-note', 'Blocked users'));
    const list = el('div');
    blocked.appendChild(list);
    box.appendChild(blocked);
    loadBlocked(list);
}

function setNotifications(box) {
    const form = el('div', 'privacy-form');
    const push = el('button', 'btn-install', 'Checking...');
    push.type = 'button';
    const pushRow = el('div', 'set-field');
    pushRow.appendChild(el('strong', 'set-label', 'Push notifications'));
    pushRow.appendChild(el('small', 'muted-note', 'Get messages and missed calls even when TalkFav is closed.'));
    pushRow.appendChild(push);
    form.appendChild(pushRow);
    refreshPushButton(push);
    form.appendChild(setSwitch('Message sound', 'Play a short sound when a new message arrives.', prefs.sound, (on) => {
        prefs.sound = on;
        if (on) beep();
    }));
    box.appendChild(form);
}

function setChats(box) {
    const form = el('div', 'privacy-form');
    form.appendChild(segmented('Theme', [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']], prefs.themeMode, (v) => { prefs.themeMode = v; }));
    form.appendChild(el('small', 'muted-note set-hint', 'System follows your phone or computer setting.'));
    form.appendChild(setSwitch('Press Enter to send', 'When off, Enter adds a new line and Ctrl + Enter sends. Shift + Enter always adds a new line.', prefs.enterSend, (on) => { prefs.enterSend = on; }));
    form.appendChild(segmented('Message text size', [['s', 'Small'], ['m', 'Medium'], ['l', 'Large']], prefs.textSize, (v) => { prefs.textSize = v; }));
    const preview = el('div', 'text-preview');
    preview.appendChild(el('div', 'msg them', 'This is how your messages will look.'));
    form.appendChild(preview);
    box.appendChild(form);
    const list = el('div', 'set-list');
    list.appendChild(settingsRow('palette', 'Wallpaper for all chats', 'Pick a background for every chat', () => openWallpaper(true)));
    box.appendChild(list);
}

function setApp(box) {
    const list = el('div', 'set-list');
    if (window.TalkFavPWA) {
        const st = window.TalkFavPWA.state();
        const row = settingsRow('download', st.installed ? 'TalkFav is installed' : 'Install TalkFav', st.installed ? 'You are using the app' : 'Use it like an app on this device',
            () => { if (!st.installed) window.TalkFavPWA.install(); });
        list.appendChild(row);
    }
    box.appendChild(list);
    const about = el('div', 'set-about');
    about.appendChild(el('strong', '', 'TalkFav'));
    about.appendChild(el('small', '', 'Chat, call and share with your favourite people.'));
    const gh = el('a', '', 'Source code on GitHub');
    gh.href = 'https://github.com/Najiur11/talkfav_chat';
    gh.target = '_blank';
    gh.rel = 'noopener';
    about.appendChild(gh);
    box.appendChild(about);
}

function setAdmin(box) {
    const list = el('div', 'set-list');
    list.appendChild(settingsRow('shield', 'Open admin panel', 'Reports, users and statistics', openAdminPanel));
    box.appendChild(list);
}

// =====================================================
// ACCOUNT: Edit profile, Password, Sessions, Delete
// =====================================================
async function openEditProfile() {
    const box = openModal('✏️ Edit profile');
    const form = el('div', 'group-form');
    const field = (label, value, ph, max) => {
        form.appendChild(el('small', 'muted-note', label));
        const i = el('input', 'picker-search');
        i.type = 'text';
        i.value = value || '';
        i.placeholder = ph;
        i.maxLength = max;
        form.appendChild(i);
        return i;
    };
    const name = field('Name', currentUser.name, 'Your name', 100);
    const uname = field('Username', currentUser.username, 'yourname', 20);
    uname.classList.add('uname-input');
    const unameNote = el('small', 'muted-note uname-note', 'People can find you with @username.');
    form.appendChild(unameNote);
    let ut = null;
    uname.addEventListener('input', () => {
        uname.value = uname.value.toLowerCase().replace(/[^a-z0-9_.]/g, '');
        clearTimeout(ut);
        const v = uname.value;
        if (v === (currentUser.username || '')) { unameNote.textContent = 'This is your username.'; unameNote.className = 'muted-note uname-note'; return; }
        ut = setTimeout(async () => {
            const r = await request('/api/users/username-available?u=' + encodeURIComponent(v)).catch(() => ({}));
            if (uname.value !== v) return;
            unameNote.textContent = r.reason === 'format' ? '3–20 characters: letters, numbers, _ or .' : (r.ok ? '@' + v + ' is available ✓' : '@' + v + ' is taken');
            unameNote.className = 'muted-note uname-note ' + (r.ok ? 'ok' : 'bad');
        }, 400);
    });
    form.appendChild(el('small', 'muted-note', 'Bio'));
    const bio = el('textarea', 'picker-search bio-input');
    bio.maxLength = 160;
    bio.rows = 2;
    bio.placeholder = 'A few words about you';
    bio.value = currentUser.bio || '';
    form.appendChild(bio);
    const phone = field('Phone', currentUser.phone, '+880 1XXX-XXXXXX', 30);
    const country = field('Country', currentUser.country, 'Country', 100);
    form.appendChild(el('small', 'muted-note', 'Links (website, GitHub, Facebook...)'));
    const linkInputs = [0, 1, 2].map(i => {
        const l = el('input', 'picker-search');
        l.type = 'url';
        l.placeholder = i === 0 ? 'https://your-site.com' : 'Another link (optional)';
        l.value = (currentUser.links || [])[i] || '';
        form.appendChild(l);
        return l;
    });
    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', closeModal);
    const save = el('button', 'btn-sm', 'Save');
    save.type = 'button';
    save.addEventListener('click', async () => {
        save.disabled = true;
        const r = await postJSON('/api/users/profile', {
            name: name.value, phone: phone.value, country: country.value, username: uname.value, bio: bio.value,
            links: linkInputs.map(l => l.value.trim()).filter(Boolean)
        }).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not save.'); save.disabled = false; return; }
        Object.assign(currentUser, { name: r.user.name, phone: r.user.phone, country: r.user.country, username: r.user.username, bio: r.user.bio, links: r.user.links || [] });
        localStorage.setItem('user', JSON.stringify(currentUser));
        $('meName').textContent = currentUser.name;
        setAvatar($('meAvatar'), currentUser.name, currentUser.avatar);
        closeModal();
        if (activeTab === 'profile') renderPane();
        showToast('Profile', 'Saved ✓');
    });
    actions.appendChild(cancel);
    actions.appendChild(save);
    form.appendChild(actions);
    box.appendChild(form);
}

async function openChangePassword() {
    const box = openModal('🔑 Change password');
    const form = el('div', 'group-form');
    form.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(form);
    let me = {};
    try { me = (await request('/api/users/me')).user || {}; } catch (e) {}
    if (!$('modalOverlay')) return;
    form.innerHTML = '';
    const pw = (ph) => { const i = el('input', 'picker-search'); i.type = 'password'; i.placeholder = ph; i.autocomplete = 'new-password'; form.appendChild(i); return i; };
    let cur = null;
    if (me.password_set) cur = pw('Current password');
    else form.appendChild(el('p', 'muted-note', 'You signed up with Google. Set a password so you can also log in with your email.'));
    const n1 = pw('New password (at least 6 characters)');
    const n2 = pw('Repeat new password');
    form.appendChild(el('small', 'muted-note', 'For safety, your other devices will be logged out.'));
    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', closeModal);
    const save = el('button', 'btn-sm', me.password_set ? 'Change password' : 'Set password');
    save.type = 'button';
    save.addEventListener('click', async () => {
        if (n1.value.length < 6) { alert('New password must be at least 6 characters.'); return; }
        if (n1.value !== n2.value) { alert('The new passwords do not match.'); return; }
        save.disabled = true;
        const r = await postJSON('/api/users/password', { current: cur ? cur.value : '', password: n1.value }).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not change password.'); save.disabled = false; return; }
        closeModal();
        showToast('Password', r.message || 'Changed ✓');
    });
    actions.appendChild(cancel);
    actions.appendChild(save);
    form.appendChild(actions);
}

async function openSessions() {
    const box = openModal('📱 Active sessions');
    const body = el('div', 'seen-list');
    body.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(body);
    let d = {};
    try { d = await request('/api/sessions'); } catch (e) {}
    if (!$('modalOverlay')) return;
    body.innerHTML = '';
    if (d.legacy) body.appendChild(el('p', 'muted-note', 'Log out and log in again on this device to see it in the list.'));
    (d.sessions || []).forEach(sx => {
        const row = el('div', 'item session-row');
        const si = el('span', 'session-icon');
        si.appendChild(icon(/Android|iPhone/.test(sx.device) ? 'phone' : 'laptop'));
        row.appendChild(si);
        const info = el('div', 'item-body');
        info.appendChild(el('strong', '', sx.device + (sx.current ? ' (this device)' : '')));
        info.appendChild(el('small', '', 'Active ' + lastSeenText(sx.last_used).replace('Last seen ', '') + (sx.ip ? ' · ' + sx.ip : '')));
        row.appendChild(info);
        if (!sx.current) {
            const b = el('button', 'btn-sm ghost', 'Log out');
            b.type = 'button';
            b.addEventListener('click', async () => {
                b.disabled = true;
                const r = await postJSON('/api/sessions/' + sx.id + '/revoke', {}).catch(() => ({}));
                if (r.ok) row.remove(); else { alert(r.message || 'Could not log out.'); b.disabled = false; }
            });
            row.appendChild(b);
        }
        body.appendChild(row);
    });
    const all = el('button', 'btn-sm danger', 'Log out all other devices');
    all.type = 'button';
    all.addEventListener('click', async () => {
        if (!confirm('Log out from all other devices?')) return;
        const r = await postJSON('/api/sessions/revoke-others', {}).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not log out.'); return; }
        closeModal();
        showToast('Sessions', 'All other devices were logged out ✓');
    });
    body.appendChild(all);
}

async function openDeleteAccount() {
    const box = openModal('🗑️ Delete account');
    const form = el('div', 'group-form');
    form.appendChild(el('p', 'delete-warning', 'This permanently deletes your account, your messages, statuses and files, and removes you from all friends and groups. This cannot be undone.'));
    let me = {};
    try { me = (await request('/api/users/me')).user || {}; } catch (e) {}
    let pw = null;
    if (me.password_set) { pw = el('input', 'picker-search'); pw.type = 'password'; pw.placeholder = 'Your password'; form.appendChild(pw); }
    const confirmBox = el('input', 'picker-search');
    confirmBox.type = 'text';
    confirmBox.placeholder = 'Type DELETE to confirm';
    form.appendChild(confirmBox);
    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', closeModal);
    const go = el('button', 'btn-sm danger', 'Delete forever');
    go.type = 'button';
    go.addEventListener('click', async () => {
        if (confirmBox.value !== 'DELETE') { alert('Please type DELETE in capital letters.'); return; }
        go.disabled = true;
        const r = await postJSON('/api/users/delete', { confirm: 'DELETE', password: pw ? pw.value : '' }).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not delete account.'); go.disabled = false; return; }
        try { await unsubscribePush(); } catch (e) {}
        localStorage.removeItem('user');
        alert('Your account has been deleted. Goodbye!');
        window.location.href = 'index.html';
    });
    actions.appendChild(cancel);
    actions.appendChild(go);
    form.appendChild(actions);
    box.appendChild(form);
}

// =====================================================
// PEOPLE YOU MAY KNOW
// =====================================================
async function drawSuggestions(container) {
    let d = {};
    try { d = await request('/api/users/suggestions'); } catch (e) {}
    const list = d.users || [];
    if (!list.length || !container.isConnected || searchResults.length) return;
    container.appendChild(el('div', 'count-note', 'People you may know'));
    list.forEach(u => {
        const item = el('div', 'item');
        const av = makeAvatar(u.name, 'clickable', u.avatar);
        av.addEventListener('click', () => openProfile(u.id));
        item.appendChild(av);
        const info = el('div', 'item-body clickable');
        info.appendChild(el('strong', '', u.name));
        info.appendChild(el('small', '', u.mutual + ' mutual friend' + (u.mutual > 1 ? 's' : '')));
        info.addEventListener('click', () => openProfile(u.id));
        item.appendChild(info);
        const add = el('button', 'btn-sm', 'Add Friend');
        add.type = 'button';
        add.addEventListener('click', async () => { if (await sendRequest(u.id, add)) { add.textContent = 'Requested ✓'; add.disabled = true; } });
        item.appendChild(add);
        container.appendChild(item);
    });
}

// =====================================================
// LOCATION + STICKER
// =====================================================
const STICKERS = ['1f431', '1f436', '1f984', '1f43c', '1f98a', '1f438', '1f435', '1f427', '1f43b', '1f430', '1f428', '1f42f', '1f389', '1f496', '1f525', '1f44d', '1f602', '1f60d', '1f973', '1f62d', '1f60e', '1f914', '1f64f', '1f4af', '1f339', '1f355', '2615', '1f382', '1f308', '1f680', '1f47b', '1f381'];

async function sendSticker(code) {
    if (!activeChat) return;
    const r = await postJSON('/api/messages/send', Object.assign({ message: '', attachment: { type: 'sticker', name: code } }, chatTarget())).catch(() => ({}));
    if (!r.ok) { alert(r.message || 'Could not send sticker.'); return; }
    loadMessages(true);
}

function shareLocation() {
    if (!activeChat) return;
    if (!navigator.geolocation) { alert('Location is not supported in this browser.'); return; }
    const target = chatTarget();
    showToast('Location', 'Finding your location...');
    navigator.geolocation.getCurrentPosition(async (pos) => {
        if (!confirm('Send your current location to this chat?')) return;
        const r = await postJSON('/api/messages/send', Object.assign({ message: '', attachment: { type: 'location', lat: pos.coords.latitude, lon: pos.coords.longitude } }, target)).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not send location.'); return; }
        loadMessages(true);
    }, (err) => {
        alert(err.code === 1 ? 'Please allow location access to share where you are.' : 'Could not get your location. Try again.');
    }, { enableHighAccuracy: true, timeout: 15000 });
}

// the spot in the middle of an OpenStreetMap tile + a pin
function locationCard(latlon) {
    const [lat, lon] = String(latlon || '').split(',').map(Number);
    const card = el('a', 'loc-card');
    card.href = 'https://www.google.com/maps?q=' + lat + ',' + lon;
    card.target = '_blank';
    card.rel = 'noopener noreferrer';
    card.addEventListener('click', (e) => e.stopPropagation());
    if (isFinite(lat) && isFinite(lon)) {
        const z = 15, n = Math.pow(2, z);
        const xf = (lon + 180) / 360 * n;
        const rad = lat * Math.PI / 180;
        const yf = (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n;
        const tx = Math.floor(xf), ty = Math.floor(yf);
        const map = el('div', 'loc-map');
        // 3x3 tiles, so the map stays filled wherever the spot sits
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const t = el('img', 'loc-tile');
            t.src = 'https://tile.openstreetmap.org/' + z + '/' + (tx + dx) + '/' + (ty + dy) + '.png';
            t.alt = '';
            t.loading = 'lazy';
            t.style.left = ((dx + 1) * 256 - (xf - tx) * 256 - 256 + 130) + 'px';
            t.style.top = ((dy + 1) * 256 - (yf - ty) * 256 - 256 + 80) + 'px';
            map.appendChild(t);
        }
        map.appendChild(el('span', 'loc-pin', '📍'));
        map.appendChild(el('small', 'loc-credit', '© OpenStreetMap'));
        card.appendChild(map);
    }
    const foot = el('span', 'loc-foot');
    const lt = el('strong', 'loc-title');
    lt.appendChild(icon('mapPin'));
    lt.appendChild(document.createTextNode('Location'));
    foot.appendChild(lt);
    foot.appendChild(el('small', '', 'Open in Google Maps ↗'));
    card.appendChild(foot);
    return card;
}

// =====================================================
// SCHEDULED MESSAGES + EXPORT
// =====================================================
async function openSchedule() {
    if (!activeChat) return;
    const target = activeChat;
    const box = openModal('⏰ Schedule a message');
    const form = el('div', 'group-form');
    const text = el('textarea', 'report-details');
    text.placeholder = 'Write your message...';
    text.maxLength = 5000;
    text.value = $('messageInput').value || '';
    form.appendChild(text);
    const when = el('input', 'picker-search');
    when.type = 'datetime-local';
    const pad = (n) => String(n).padStart(2, '0');
    const d0 = new Date(Date.now() + 60 * 60 * 1000);
    when.value = d0.getFullYear() + '-' + pad(d0.getMonth() + 1) + '-' + pad(d0.getDate()) + 'T' + pad(d0.getHours()) + ':' + pad(d0.getMinutes());
    form.appendChild(el('small', 'muted-note', 'Send at (your local time):'));
    form.appendChild(when);
    const list = el('div', 'sched-list');
    form.appendChild(list);
    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Close');
    cancel.type = 'button';
    cancel.addEventListener('click', closeModal);
    const go = el('button', 'btn-sm', 'Schedule');
    go.type = 'button';
    const params = target.isGroup ? 'group=' + target.id : 'user=' + target.id;
    const drawList = async () => {
        list.innerHTML = '';
        let d = {};
        try { d = await request('/api/messages/scheduled?' + params); } catch (e) {}
        const items = d.scheduled || [];
        if (!items.length) return;
        list.appendChild(el('div', 'count-note', 'Scheduled in this chat (' + items.length + ')'));
        items.forEach(it => {
            const row = el('div', 'sched-item');
            const info = el('div', 'item-body');
            info.appendChild(el('strong', '', new Date(it.send_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })));
            info.appendChild(el('small', '', shortText(it.message, 80)));
            row.appendChild(info);
            const x = el('button', 'btn-sm ghost', 'Cancel');
            x.type = 'button';
            x.addEventListener('click', async () => { await postJSON('/api/messages/scheduled/' + it.id + '/cancel', {}).catch(() => {}); drawList(); });
            row.appendChild(x);
            list.appendChild(row);
        });
    };
    go.addEventListener('click', async () => {
        const at = new Date(when.value);
        if (!text.value.trim()) { alert('Write a message first.'); return; }
        if (isNaN(at)) { alert('Pick a date and time.'); return; }
        go.disabled = true;
        const r = await postJSON('/api/messages/schedule', Object.assign({ message: text.value.trim(), send_at: at.toISOString() },
            target.isGroup ? { group_id: target.id } : { receiver_id: target.id })).catch(() => ({}));
        go.disabled = false;
        if (!r.ok) { alert(r.message || 'Could not schedule.'); return; }
        text.value = '';
        if ($('messageInput').value) $('messageInput').value = '';
        showToast('Scheduled', 'Will be sent at ' + at.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' }));
        drawList();
    });
    actions.appendChild(cancel);
    actions.appendChild(go);
    form.appendChild(actions);
    box.appendChild(form);
    drawList();
}

async function exportChat() {
    if (!activeChat) return;
    try {
        const res = await authFetch('/api/chats/export?' + (activeChat.isGroup ? 'group=' : 'user=') + activeChat.id);
        if (!res.ok) { alert('Could not export this chat.'); return; }
        const blob = await res.blob();
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'talkfav-' + (activeChat.name || 'chat').replace(/[^\w\- ]+/g, '').trim() + '.txt';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
        showToast('Export', 'Chat downloaded ✓');
    } catch (err) { console.error(err); alert('Could not export this chat.'); }
}

// =====================================================
// ADMIN PANEL (only people in ADMIN_EMAILS)
// =====================================================
async function openAdminPanel() {
    const box = openModal('🛡️ Admin panel');
    box.classList.add('admin-box');
    const body = el('div', 'admin-panel');
    body.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(body);
    let st = {}, rep = {};
    try { [st, rep] = await Promise.all([request('/api/admin/stats'), request('/api/admin/reports')]); } catch (e) {}
    if (!$('modalOverlay')) return;
    body.innerHTML = '';
    if (st.message) { body.appendChild(el('p', 'muted-note', st.message)); return; }

    const grid = el('div', 'admin-stats');
    [['Users', st.users], ['New (7 days)', st.new_users_7d], ['Online now', st.online], ['Messages', st.messages],
     ['Today', st.messages_today], ['Groups', st.groups], ['Open reports', st.open_reports], ['Banned', st.banned]].forEach(([k, v]) => {
        const c = el('div', 'admin-stat');
        c.appendChild(el('b', '', String(v === undefined ? '-' : v)));
        c.appendChild(el('small', '', k));
        grid.appendChild(c);
    });
    body.appendChild(grid);

    body.appendChild(el('div', 'count-note', 'Reports'));
    const reps = rep.reports || [];
    if (!reps.length) body.appendChild(el('small', 'muted-note', 'No reports. 🎉'));
    reps.forEach(r => {
        const row = el('div', 'admin-report' + (r.resolved ? ' done' : ''));
        const info = el('div', 'item-body');
        info.appendChild(el('strong', '', r.reported + ' · ' + r.reason + (r.banned ? ' · BANNED' : '')));
        info.appendChild(el('small', '', 'by ' + r.reporter + ' · ' + dayLabel(new Date(r.created_at)) + (r.details ? ' · "' + shortText(r.details, 80) + '"' : '')));
        row.appendChild(info);
        if (!r.resolved) {
            const ok = el('button', 'btn-sm ghost', 'Resolve');
            ok.type = 'button';
            ok.addEventListener('click', async () => { await postJSON('/api/admin/reports/' + r.id + '/resolve', {}); openAdminPanel(); });
            row.appendChild(ok);
        }
        const ban = el('button', 'btn-sm ' + (r.banned ? 'ghost' : 'danger'), r.banned ? 'Unban' : 'Ban');
        ban.type = 'button';
        ban.addEventListener('click', () => adminBan(r.reported_id, r.reported, !r.banned));
        row.appendChild(ban);
        body.appendChild(row);
    });

    body.appendChild(el('div', 'count-note', 'Users'));
    const q = el('input', 'picker-search');
    q.type = 'text';
    q.placeholder = 'Search by name or email...';
    body.appendChild(q);
    const ulist = el('div', 'admin-users');
    body.appendChild(ulist);
    const drawUsers = async () => {
        let d = {};
        try { d = await request('/api/admin/users?q=' + encodeURIComponent(q.value.trim())); } catch (e) {}
        ulist.innerHTML = '';
        (d.users || []).forEach(u => {
            const row = el('div', 'admin-report' + (u.banned ? ' done' : ''));
            const info = el('div', 'item-body');
            info.appendChild(el('strong', '', u.name + (u.banned ? ' · BANNED' : '')));
            info.appendChild(el('small', '', u.email + ' · joined ' + dayLabel(new Date(u.created_at)) + (u.reports ? ' · ' + u.reports + ' reports' : '')));
            row.appendChild(info);
            if (u.id !== currentUser.id) {
                const ban = el('button', 'btn-sm ' + (u.banned ? 'ghost' : 'danger'), u.banned ? 'Unban' : 'Ban');
                ban.type = 'button';
                ban.addEventListener('click', () => adminBan(u.id, u.name, !u.banned));
                row.appendChild(ban);
            }
            ulist.appendChild(row);
        });
    };
    let t = null;
    q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(drawUsers, 350); });
    drawUsers();

    // ---- Error log ----
    const ehead = el('div', 'admin-err-head');
    ehead.appendChild(el('div', 'count-note', 'Error log (last 30 days)'));
    const clear = el('button', 'btn-sm ghost', 'Clear');
    clear.type = 'button';
    ehead.appendChild(clear);
    body.appendChild(ehead);
    const elist = el('div', 'admin-users');
    body.appendChild(elist);
    const drawErrors = async () => {
        let d = {};
        try { d = await request('/api/admin/errors'); } catch (e) {}
        elist.innerHTML = '';
        const errs = d.errors || [];
        if (!errs.length) { elist.appendChild(el('small', 'muted-note', 'No errors. Everything looks good.')); return; }
        errs.slice(0, 40).forEach(e => {
            const row = el('details', 'admin-err');
            const sum = el('summary');
            sum.appendChild(el('span', 'err-src ' + e.source, e.source));
            sum.appendChild(el('span', 'err-msg', e.message));
            sum.appendChild(el('small', '', new Date(e.created_at).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })));
            row.appendChild(sum);
            row.appendChild(el('pre', '', [e.path, e.user_name ? 'User: ' + e.user_name : '', e.user_agent, e.stack].filter(Boolean).join('\n')));
            elist.appendChild(row);
        });
    };
    clear.addEventListener('click', async () => {
        if (!confirm('Delete all error logs?')) return;
        await postJSON('/api/admin/errors/clear', {}).catch(() => {});
        drawErrors();
    });
    drawErrors();
}

async function adminBan(id, name, ban) {
    if (!confirm((ban ? 'Ban ' : 'Unban ') + name + '?' + (ban ? '\n\nThey will be logged out everywhere and cannot log in.' : ''))) return;
    const r = await postJSON('/api/admin/users/' + id + '/ban', { ban }).catch(() => ({}));
    if (!r.ok) { alert(r.message || 'Could not update.'); return; }
    showToast('Admin', (ban ? 'Banned ' : 'Unbanned ') + name);
    openAdminPanel();
}

// =====================================================
// DISAPPEARING MESSAGES
// =====================================================
const TIMER_CHOICES = [[0, 'Off'], [3600, '1 hour'], [86400, '24 hours'], [604800, '7 days'], [7776000, '90 days']];
function timerText(sec) { const c = TIMER_CHOICES.find(x => x[0] === sec); return c ? c[1] : ''; }

async function loadChatTimer() {
    if (!activeChat) return;
    const key0 = chatKey(activeChat);
    try {
        const d = await request('/api/chat-timer?type=' + (activeChat.isGroup ? 'g' : 'u') + '&id=' + activeChat.id);
        if (!activeChat || chatKey(activeChat) !== key0) return;
        chatTimerSec = d.seconds || 0;
        refreshChatHead();
    } catch (e) {}
}

function openChatTimer() {
    if (!activeChat) return;
    const box = openModal('⏳ Disappearing messages');
    const form = el('div', 'group-form');
    form.appendChild(el('p', 'muted-note', 'New messages in this chat will disappear for everyone after the time you choose. Messages sent before this change stay.'));
    const target = activeChat;
    TIMER_CHOICES.forEach(([sec, label]) => {
        const row = el('label', 'fwd-row');
        const r = el('input');
        r.type = 'radio';
        r.name = 'chatTimer';
        r.checked = sec === chatTimerSec;
        r.addEventListener('change', async () => {
            const res = await postJSON('/api/chat-timer', { type: target.isGroup ? 'g' : 'u', id: target.id, seconds: sec }).catch(() => ({}));
            if (!res.ok) { alert(res.message || 'Could not change the timer.'); return; }
            if (activeChat && chatKey(activeChat) === chatKey(target)) { chatTimerSec = sec; refreshChatHead(); loadMessages(true); }
            closeModal();
            showToast('Disappearing messages', sec ? 'On · ' + label : 'Off');
        });
        row.appendChild(r);
        row.appendChild(el('span', '', label));
        form.appendChild(row);
    });
    box.appendChild(form);
}

// remove expired messages from the screen too (the server also deletes them every 5 minutes)
setInterval(() => {
    if (!currentMsgs.length) return;
    const now = Date.now();
    if (currentMsgs.some(m => m.expires_at && new Date(m.expires_at).getTime() <= now)) {
        currentMsgs = currentMsgs.filter(m => !(m.expires_at && new Date(m.expires_at).getTime() <= now));
        lastMsgKey = null;
        renderMessages('auto');
    }
}, 30000);

// =====================================================
// GIF PICKER
// =====================================================
let gifPanel = null;
let gifNext = null;
let gifQuery = '';
let gifLoading = false;

function closeGifPanel() { if (gifPanel) gifPanel.hidden = true; }

async function toggleGifPanel(btn) {
    if (!activeChat) return;
    if (gifPanel && !gifPanel.hidden) { gifPanel.hidden = true; return; }
    if (!gifPanel) {
        gifPanel = el('div', 'gif-panel');
        const search = el('input', 'picker-search');
        search.type = 'text';
        search.placeholder = 'Search GIFs...';
        let t = null;
        search.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => loadGifs(search.value.trim(), true), 400); });
        gifPanel.appendChild(search);
        const grid = el('div', 'gif-grid');
        grid.addEventListener('scroll', () => { if (grid.scrollTop + grid.clientHeight > grid.scrollHeight - 120) loadGifs(gifQuery, false); });
        gifPanel.appendChild(grid);
        const cfg = await getConfig();
        gifPanel.appendChild(el('small', 'gif-credit', 'Powered by ' + (cfg.gifProvider || 'GIF')));
        gifPanel.addEventListener('click', (e) => e.stopPropagation());
        document.body.appendChild(gifPanel);
        document.addEventListener('click', closeGifPanel);
        loadGifs('', true);
    }
    gifPanel.hidden = false;
    const r = btn.getBoundingClientRect();
    const w = Math.min(360, window.innerWidth - 16);
    gifPanel.style.width = w + 'px';
    gifPanel.style.left = Math.max(8, Math.min(r.left, window.innerWidth - w - 8)) + 'px';
    gifPanel.style.top = Math.max(8, r.top - gifPanel.offsetHeight - 8) + 'px';
    gifPanel.querySelector('input').focus();
}

async function loadGifs(q, reset) {
    if (gifLoading || (!reset && !gifNext)) return;
    gifLoading = true;
    const grid = gifPanel.querySelector('.gif-grid');
    if (reset) { grid.innerHTML = ''; gifNext = null; gifQuery = q; grid.appendChild(el('small', 'muted-note', 'Loading...')); }
    try {
        const params = new URLSearchParams({ q });
        if (!reset && gifNext) params.set('pos', gifNext);
        const d = await request('/api/gifs?' + params);
        if (q !== gifQuery) return;
        if (reset) grid.innerHTML = '';
        if (!d.gifs) { grid.appendChild(el('small', 'muted-note', d.message || 'Could not load GIFs.')); return; }
        if (reset && !d.gifs.length) grid.appendChild(el('small', 'muted-note', 'No GIFs found.'));
        d.gifs.forEach(g => {
            const b = el('button', 'gif-item');
            b.type = 'button';
            b.title = g.title;
            const img = el('img');
            img.src = g.preview;
            img.alt = g.title;
            img.loading = 'lazy';
            img.referrerPolicy = 'no-referrer';
            b.appendChild(img);
            b.addEventListener('click', () => sendGif(g));
            grid.appendChild(b);
        });
        gifNext = d.next;
    } catch (err) { console.error(err); }
    finally { gifLoading = false; }
}

async function sendGif(g) {
    if (!activeChat) return;
    closeGifPanel();
    try {
        const body = Object.assign({ message: '', attachment: { type: 'gif', url: g.url, name: g.title } }, chatTarget());
        const r = await postJSON('/api/messages/send', body);
        if (!r.ok) { alert(r.message || 'Could not send GIF.'); return; }
        loadMessages(true);
    } catch (err) { console.error(err); }
}

// =====================================================
// CHAT WALLPAPER (only on your own screen)
// =====================================================
const WALLPAPERS = ['sky', 'sunset', 'mint', 'lavender', 'peach', 'night', 'ocean', 'forest', 'dots', 'doodle', 'hearts', 'grid'];

function currentWallpaper() {
    if (!activeChat) return null;
    const own = chatSettings[(activeChat.isGroup ? 'g' : 'u') + activeChat.id];
    if (own && own.wallpaper) return own.wallpaper;
    const all = chatSettings['a0'];
    return all && all.wallpaper ? all.wallpaper : null;
}

function applyWallpaper() {
    const sec = $('chatSection');
    if (!sec) return;
    sec.className = sec.className.split(' ').filter(c => !c.startsWith('wp-')).join(' ');
    sec.style.removeProperty('--wp-image');
    const w = currentWallpaper();
    if (!w) return;
    if (WALLPAPERS.includes(w)) sec.classList.add('wp-' + w);
    else if (/^https:\/\//.test(w)) {
        sec.classList.add('wp-photo');
        sec.style.setProperty('--wp-image', 'url("' + cldUrl(w, 'c_fill,w_1200,h_1600,q_auto,f_auto').replace(/"/g, '') + '")');
    }
}

function openWallpaper(allOnly) {
    if (!activeChat && !allOnly) return;
    const target = allOnly ? null : activeChat;
    const box = openModal('🎨 Chat wallpaper');
    const form = el('div', 'group-form');
    const allRow = el('label', 'fwd-row');
    const all = el('input');
    all.type = 'checkbox';
    allRow.appendChild(all);
    allRow.appendChild(el('span', '', 'Use for all my chats'));
    if (allOnly) { all.checked = true; allRow.hidden = true; }      // from Settings: the default for all chats

    const save = async (wallpaper) => {
        const body = all.checked ? { type: 'a', wallpaper } : { type: target.isGroup ? 'g' : 'u', id: target.id, wallpaper };
        const r = await postJSON('/api/chat-settings', body).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not save wallpaper.'); return; }
        // choosing "all chats" removes this chat's own one, so the default shows
        if (all.checked && target) await postJSON('/api/chat-settings', { type: target.isGroup ? 'g' : 'u', id: target.id, wallpaper: null }).catch(() => {});
        await loadChatSettings();
        closeModal();
        showToast('Wallpaper', 'Updated ✓');
    };

    const grid = el('div', 'wp-grid');
    const none = el('button', 'wp-swatch wp-none', 'None');
    none.type = 'button';
    none.addEventListener('click', () => save(null));
    grid.appendChild(none);
    WALLPAPERS.forEach(w => {
        const b = el('button', 'wp-swatch wp-' + w + (currentWallpaper() === w ? ' sel' : ''));
        b.type = 'button';
        b.title = w;
        b.addEventListener('click', () => save(w));
        grid.appendChild(b);
    });
    form.appendChild(grid);

    const file = el('input');
    file.type = 'file';
    file.accept = 'image/*';
    file.hidden = true;
    const prog = el('small', 'muted-note');
    const up = el('button', 'btn-sm ghost', 'Upload my own photo');
    up.type = 'button';
    up.addEventListener('click', () => file.click());
    file.addEventListener('change', async () => {
        if (!file.files[0]) return;
        try {
            const result = await uploadImageFile(file.files[0], prog);
            await save({ url: result.secure_url, public_id: result.public_id });
        } catch (err) { alert(err.message); prog.textContent = ''; }
    });
    form.appendChild(up);
    form.appendChild(file);
    form.appendChild(prog);
    form.appendChild(allRow);
    form.appendChild(el('small', 'muted-note', 'Only you see your wallpaper.'));
    box.appendChild(form);
}

// =====================================================
// PRIVACY SETTINGS
// =====================================================
async function openPrivacy() {
    const box = openModal('🔒 Privacy');
    const form = el('div', 'privacy-form');
    form.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(form);
    let data;
    try { data = await request('/api/users/privacy'); } catch (e) { data = {}; }
    if (!$('modalOverlay')) return;
    form.innerHTML = '';
    const p = data.privacy || {};
    const save = async (change, revert) => {
        const r = await postJSON('/api/users/privacy', change).catch(() => ({}));
        if (!r.ok) { alert(r.message || 'Could not save.'); revert(); return; }
        showToast('Privacy', 'Saved ✓');
    };
    const toggle = (key, title, desc, invert) => {
        const row = el('label', 'privacy-row');
        const info = el('span', 'privacy-info');
        info.appendChild(el('strong', '', title));
        info.appendChild(el('small', '', desc));
        row.appendChild(info);
        const cb = el('input', 'switch');
        cb.type = 'checkbox';
        cb.checked = invert ? !p[key] : !!p[key];
        cb.addEventListener('change', () => {
            const val = invert ? !cb.checked : cb.checked;
            save({ [key]: val }, () => { cb.checked = !cb.checked; });
        });
        row.appendChild(cb);
        form.appendChild(row);
    };
    toggle('hide_online', 'Show when I\u2019m online', 'Friends see a green dot when you are online.', true);
    toggle('hide_last_seen', 'Show my last seen', 'Friends see "Last seen 5 min ago".', true);
    toggle('read_receipts', 'Read receipts (✓✓ and Seen by)', 'If you turn this off, you also won\u2019t see when others read your messages.', false);

    const row = el('div', 'privacy-row');
    const info = el('span', 'privacy-info');
    info.appendChild(el('strong', '', 'Who can see my profile photo'));
    info.appendChild(el('small', '', 'People who are not your friends see your initial instead.'));
    row.appendChild(info);
    const sel = el('select', 'setting-select');
    [['everyone', 'Everyone'], ['friends', 'Only friends']].forEach(([v, t]) => {
        const o = el('option', '', t);
        o.value = v;
        if ((p.avatar_visibility || 'everyone') === v) o.selected = true;
        sel.appendChild(o);
    });
    const prev = sel.value;
    sel.addEventListener('change', () => save({ avatar_visibility: sel.value }, () => { sel.value = prev; }));
    row.appendChild(sel);
    form.appendChild(row);
}

// =====================================================
// GROUP "SEEN BY"
// =====================================================
async function openSeenBy(msg) {
    if (!isGroupChat()) return;
    const box = openModal('👁 Seen by');
    const body = el('div', 'seen-list');
    body.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(body);
    let data;
    try { data = await request('/api/groups/' + activeChat.id + '/messages/' + msg.id + '/seen'); } catch (e) { data = {}; }
    if (!$('modalOverlay')) return;
    body.innerHTML = '';
    if (!data.seen) { body.appendChild(el('p', 'muted-note', data.message || 'Could not load.')); return; }
    const section = (title, list, cls) => {
        body.appendChild(el('div', 'count-note', title + ' (' + list.length + ')'));
        if (!list.length) { body.appendChild(el('small', 'muted-note', '—')); return; }
        list.forEach(u => {
            const r = el('div', 'item ' + cls);
            r.appendChild(makeAvatar(u.name, '', u.avatar));
            r.appendChild(el('strong', '', u.name));
            body.appendChild(r);
        });
    };
    section('✓✓ Seen', data.seen, 'seen-row');
    section('Not seen yet', data.not_seen, 'unseen-row');
    body.appendChild(el('small', 'muted-note', 'People who turned off read receipts are not shown.'));
}

// =====================================================
// STATUS / STORY (24 hours)
// =====================================================
const STATUS_BGS = ['#7c5cff', '#2f7bff', '#ec1fc8', '#16a34a', '#f59e0b', '#ef4444', '#0f172a', '#0ea5e9'];

async function loadStatuses() {
    try {
        const data = await request('/api/statuses');
        statusGroups = data.statuses || [];
        drawStatusStrip();
    } catch (err) { console.error(err); }
}

function timeAgo(ts) {
    const sec = (Date.now() - new Date(ts).getTime()) / 1000;
    if (sec < 60) return 'just now';
    if (sec < 3600) return Math.floor(sec / 60) + ' min ago';
    return Math.floor(sec / 3600) + ' h ago';
}

function drawStatusStrip() {
    const strip = $('statusStrip');
    if (!strip) return;
    strip.innerHTML = '';
    const mine = statusGroups.find(g => g.user.id === currentUser.id);

    // my status: view it if there is one, + to add a new one
    const me = el('div', 'status-item');
    const meRing = el('button', 'status-ring' + (mine ? ' mine' : ' empty'));
    meRing.type = 'button';
    meRing.appendChild(makeAvatar(currentUser.name, '', currentUser.avatar));
    meRing.addEventListener('click', () => { if (mine) openStatusViewer(statusGroups.indexOf(mine), 0); else openCreateStatus(); });
    me.appendChild(meRing);
    const plus = el('button', 'status-plus', '+');
    plus.type = 'button';
    plus.title = 'Add status';
    plus.addEventListener('click', (e) => { e.stopPropagation(); openCreateStatus(); });
    me.appendChild(plus);
    me.appendChild(el('small', '', 'My status'));
    strip.appendChild(me);

    statusGroups.forEach((g, gi) => {
        if (g.user.id === currentUser.id) return;
        const it = el('div', 'status-item');
        const ring = el('button', 'status-ring' + (g.all_viewed ? ' viewed' : ''));
        ring.type = 'button';
        ring.title = g.user.name;
        ring.appendChild(makeAvatar(g.user.name, '', g.user.avatar));
        ring.addEventListener('click', () => {
            const first = g.statuses.findIndex(x => !x.viewed);          // start from the unseen ones
            openStatusViewer(gi, first === -1 ? 0 : first);
        });
        it.appendChild(ring);
        it.appendChild(el('small', '', g.user.name.split(' ')[0]));
        strip.appendChild(it);
    });
}

// ---------- new status ----------
function openCreateStatus() {
    const box = openModal('New status');
    const form = el('div', 'group-form status-form');
    let bg = STATUS_BGS[0];

    const tabs = el('div', 'filter-chips');
    const tText = el('button', 'chip active', 'Text');
    const tMedia = el('button', 'chip', 'Photo / Video');
    tText.type = tMedia.type = 'button';
    tabs.appendChild(tText);
    tabs.appendChild(tMedia);
    form.appendChild(tabs);

    // text
    const textPane = el('div', 'status-text-pane');
    const preview = el('textarea', 'status-preview');
    preview.placeholder = 'Type a status...';
    preview.maxLength = 700;
    preview.style.background = bg;
    textPane.appendChild(preview);
    const colors = el('div', 'status-colors');
    STATUS_BGS.forEach(c => {
        const b = el('button', 'status-color' + (c === bg ? ' sel' : ''));
        b.type = 'button';
        b.style.background = c;
        b.addEventListener('click', () => {
            bg = c;
            preview.style.background = c;
            colors.querySelectorAll('.status-color').forEach(x => x.classList.toggle('sel', x === b));
        });
        colors.appendChild(b);
    });
    textPane.appendChild(colors);
    form.appendChild(textPane);

    // photo / video
    const mediaPane = el('div', 'status-media-pane');
    mediaPane.hidden = true;
    const file = el('input');
    file.type = 'file';
    file.accept = 'image/*,video/*';
    const note = el('small', 'muted-note', 'Photo up to 10 MB, video up to 50 MB. Statuses disappear after 24 hours.');
    const prog = el('small', 'muted-note');
    mediaPane.appendChild(file);
    mediaPane.appendChild(note);
    mediaPane.appendChild(prog);
    form.appendChild(mediaPane);

    tText.addEventListener('click', () => { tText.classList.add('active'); tMedia.classList.remove('active'); textPane.hidden = false; mediaPane.hidden = true; });
    tMedia.addEventListener('click', () => { tMedia.classList.add('active'); tText.classList.remove('active'); textPane.hidden = true; mediaPane.hidden = false; });

    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', closeModal);
    const post = el('button', 'btn-sm', 'Share status');
    post.type = 'button';
    post.addEventListener('click', async () => {
        post.disabled = true;
        try {
            let body;
            if (!textPane.hidden) {
                if (!preview.value.trim()) { alert('Write something first.'); post.disabled = false; return; }
                body = { type: 'text', text: preview.value.trim(), bg };
            } else {
                const f = file.files[0];
                if (!f) { alert('Choose a photo or video.'); post.disabled = false; return; }
                const kind = f.type.startsWith('video/') ? 'video' : (f.type.startsWith('image/') ? 'image' : null);
                if (!kind) { alert('Please choose a photo or video.'); post.disabled = false; return; }
                if (f.size > UPLOAD_LIMIT_MB[kind] * 1024 * 1024) { alert('File is too large. Max ' + UPLOAD_LIMIT_MB[kind] + ' MB.'); post.disabled = false; return; }
                const sig = await postJSON('/api/upload/sign', { kind, size: f.size, name: f.name });
                if (!sig.ok) throw new Error(sig.message || 'Upload not allowed');
                const fd = new FormData();
                fd.append('file', f);
                Object.entries(sig.fields).forEach(([k, v]) => fd.append(k, v));
                const result = await xhrUpload(sig.uploadUrl, fd, { setProgress(p) { prog.textContent = p < 100 ? 'Uploading ' + p + '%' : 'Sharing...'; } });
                body = { type: kind, url: result.secure_url, public_id: result.public_id };
            }
            const r = await postJSON('/api/statuses', body);
            if (!r.ok) throw new Error(r.message || 'Could not share status');
            closeModal();
            showToast('Status', 'Shared ✓ (visible to friends for 24 hours)');
            loadStatuses();
        } catch (err) { console.error(err); alert(err.message); post.disabled = false; prog.textContent = ''; }
    });
    actions.appendChild(cancel);
    actions.appendChild(post);
    form.appendChild(actions);
    box.appendChild(form);
    preview.focus();
}

// ---------- viewing a status (full screen) ----------
let sv = null;      // { gi, si, timer, start, dur, paused, el }

function closeStatusViewer() {
    if (!sv) return;
    clearTimeout(sv.timer);
    cancelAnimationFrame(sv.raf);
    sv.el.remove();
    sv = null;
    loadStatuses();
}

function openStatusViewer(gi, si) {
    closeStatusViewer();
    const ov = el('div', 'status-viewer');
    document.body.appendChild(ov);
    sv = { gi, si, timer: null, raf: 0, start: 0, dur: 5000, elapsed: 0, paused: false, el: ov };
    ov.addEventListener('click', (e) => { if (e.target === ov) closeStatusViewer(); });
    showStatus();
}

function showStatus() {
    if (!sv) return;
    const g = statusGroups[sv.gi];
    if (!g) { closeStatusViewer(); return; }
    const st = g.statuses[sv.si];
    if (!st) { nextStatusGroup(); return; }
    const own = g.user.id === currentUser.id;
    const ov = sv.el;
    ov.innerHTML = '';
    clearTimeout(sv.timer);
    cancelAnimationFrame(sv.raf);

    const frame = el('div', 'sv-frame');
    // progress bar at the top
    const bars = el('div', 'sv-bars');
    g.statuses.forEach((_, i) => {
        const b = el('span', 'sv-bar');
        const fill = el('i');
        fill.style.width = i < sv.si ? '100%' : '0%';
        b.appendChild(fill);
        bars.appendChild(b);
    });
    frame.appendChild(bars);

    const head = el('div', 'sv-head');
    head.appendChild(makeAvatar(g.user.name, '', g.user.avatar));
    const who = el('div', 'sv-who');
    who.appendChild(el('strong', '', own ? 'My status' : g.user.name));
    who.appendChild(el('small', '', timeAgo(st.created_at)));
    head.appendChild(who);
    const x = el('button', 'sv-x', '✕');
    x.type = 'button';
    x.addEventListener('click', closeStatusViewer);
    head.appendChild(x);
    frame.appendChild(head);

    const content = el('div', 'sv-content');
    let video = null;
    if (st.type === 'text') {
        content.classList.add('sv-text');
        content.style.background = st.bg || STATUS_BGS[0];
        appendMessageText(content, st.text || '');
    } else if (st.type === 'image') {
        const img = el('img', 'sv-media');
        img.src = cldUrl(st.media_url, 'c_limit,w_1080,q_auto,f_auto');
        img.alt = '';
        content.appendChild(img);
    } else {
        video = document.createElement('video');
        video.className = 'sv-media';
        video.src = cldUrl(st.media_url, 'q_auto', 'mp4');
        video.playsInline = true;
        video.autoplay = true;
        content.appendChild(video);
    }
    frame.appendChild(content);

    // tap left = previous, right = next; press and hold to pause
    const prevZone = el('button', 'sv-zone sv-prev');
    const nextZone = el('button', 'sv-zone sv-next');
    prevZone.type = nextZone.type = 'button';
    prevZone.setAttribute('aria-label', 'Previous');
    nextZone.setAttribute('aria-label', 'Next');
    prevZone.addEventListener('click', () => { if (sv.si > 0) { sv.si--; showStatus(); } else if (sv.gi > 0) { sv.gi--; sv.si = 0; showStatus(); } });
    nextZone.addEventListener('click', () => advanceStatus());
    [prevZone, nextZone].forEach(z => {
        z.addEventListener('pointerdown', () => pauseStatus(true));
        z.addEventListener('pointerup', () => pauseStatus(false));
        z.addEventListener('pointerleave', () => pauseStatus(false));
    });
    frame.appendChild(prevZone);
    frame.appendChild(nextZone);

    if (own) {
        const foot = el('div', 'sv-foot');
        const views = el('button', 'sv-btn', (st.view_count || 0) + ' views');
        views.type = 'button';
        views.addEventListener('click', () => showStatusViewers(st));
        const del = el('button', 'sv-btn', 'Delete');
        del.type = 'button';
        del.addEventListener('click', async () => {
            if (!confirm('Delete this status?')) return;
            const r = await postJSON('/api/statuses/' + st.id + '/delete', {});
            if (!r.ok) { alert(r.message || 'Could not delete.'); return; }
            g.statuses.splice(sv.si, 1);
            if (!g.statuses.length) closeStatusViewer(); else { if (sv.si >= g.statuses.length) sv.si = g.statuses.length - 1; showStatus(); }
        });
        foot.appendChild(views);
        foot.appendChild(del);
        frame.appendChild(foot);
    } else if (!st.viewed) {
        st.viewed = true;
        postJSON('/api/statuses/' + st.id + '/view', {}).catch(() => {});
    }
    ov.appendChild(frame);

    // how long to show: text/photo 5 sec, video its own length (max 30 sec)
    sv.elapsed = 0;
    sv.paused = false;
    const fill = bars.children[sv.si].firstChild;
    const startTimer = (dur) => {
        sv.dur = dur;
        sv.start = performance.now();
        const tick = () => {
            if (!sv) return;
            if (!sv.paused) {
                const t = sv.elapsed + (performance.now() - sv.start);
                fill.style.width = Math.min(100, t / sv.dur * 100) + '%';
                if (t >= sv.dur) { advanceStatus(); return; }
            }
            sv.raf = requestAnimationFrame(tick);
        };
        sv.raf = requestAnimationFrame(tick);
    };
    sv.video = video;
    if (video) {
        video.addEventListener('loadedmetadata', () => startTimer(Math.min(30000, (video.duration || 5) * 1000)), { once: true });
        video.addEventListener('error', () => startTimer(5000), { once: true });
    } else startTimer(5000);
}

function pauseStatus(on) {
    if (!sv || sv.paused === on) return;
    if (on) { sv.elapsed += performance.now() - sv.start; sv.paused = true; if (sv.video) sv.video.pause(); }
    else { sv.start = performance.now(); sv.paused = false; if (sv.video) sv.video.play().catch(() => {}); }
}

function advanceStatus() {
    if (!sv) return;
    const g = statusGroups[sv.gi];
    if (g && sv.si < g.statuses.length - 1) { sv.si++; showStatus(); }
    else nextStatusGroup();
}

function nextStatusGroup() {
    if (!sv) return;
    // close after my own statuses; for others, go to the next person
    if (statusGroups[sv.gi] && statusGroups[sv.gi].user.id === currentUser.id) { closeStatusViewer(); return; }
    const next = statusGroups.findIndex((g, i) => i > sv.gi && g.user.id !== currentUser.id);
    if (next === -1) { closeStatusViewer(); return; }
    sv.gi = next;
    sv.si = 0;
    showStatus();
}

async function showStatusViewers(st) {
    pauseStatus(true);
    let data;
    try { data = await request('/api/statuses/' + st.id + '/viewers'); } catch (e) { data = {}; }
    const list = data.viewers || [];
    const panel = el('div', 'sv-viewers');
    panel.appendChild(el('strong', '', 'Viewed by ' + list.length));
    if (!list.length) panel.appendChild(el('small', '', 'No views yet.'));
    list.forEach(v => {
        const r = el('div', 'sv-viewer');
        r.appendChild(makeAvatar(v.name, 'tiny', v.avatar));
        r.appendChild(el('span', '', v.name));
        r.appendChild(el('small', '', timeAgo(v.viewed_at)));
        panel.appendChild(r);
    });
    const close = el('button', 'sv-btn', 'Close');
    close.type = 'button';
    close.addEventListener('click', () => { panel.remove(); pauseStatus(false); });
    panel.appendChild(close);
    if (sv) sv.el.querySelector('.sv-frame').appendChild(panel);
}

// =====================================================
// PUSH NOTIFICATION (even when the app is closed)
// =====================================================
let appConfig = null;
async function getConfig() {
    if (appConfig) return appConfig;
    try { appConfig = await (await fetch(API + '/api/config')).json(); } catch (e) { appConfig = {}; }
    return appConfig;
}

function pushSupported() {
    return 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

function urlB64ToUint8Array(base64) {
    const padding = '='.repeat((4 - base64.length % 4) % 4);
    const raw = atob((base64 + padding).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from([...raw].map(c => c.charCodeAt(0)));
}

// get a "subscription" from the browser and send it to the server
async function subscribePush(askPermission) {
    if (!pushSupported()) return 'unsupported';
    const cfg = await getConfig();
    if (!cfg.vapidPublicKey) return 'off';
    let perm = Notification.permission;
    if (perm === 'default' && askPermission) perm = await Notification.requestPermission();
    if (perm !== 'granted') return perm;
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8Array(cfg.vapidPublicKey) });
    await postJSON('/api/push/subscribe', { subscription: sub.toJSON() });
    return 'granted';
}

async function unsubscribePush() {
    if (!pushSupported()) return;
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub) {
        await postJSON('/api/push/unsubscribe', { endpoint: sub.endpoint }).catch(() => {});
        await sub.unsubscribe().catch(() => {});
    }
}

// if permission was given before, turn it on quietly (new device / after login)
function initPush() {
    if (pushSupported() && Notification.permission === 'granted') subscribePush(false).catch(console.error);
}

async function refreshPushButton(btn) {
    const setLabel = (text, disabled) => { btn.textContent = text; btn.disabled = !!disabled; };
    if (!pushSupported()) {
        const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent);
        setLabel(ios ? 'Notifications: install the app first (Share → Add to Home Screen)' : 'Notifications are not supported in this browser', true);
        return;
    }
    const cfg = await getConfig();
    if (!cfg.vapidPublicKey) { setLabel('Notifications are not set up on the server yet', true); return; }
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    const on = Notification.permission === 'granted' && !!sub;
    if (Notification.permission === 'denied') { setLabel('Notifications blocked (allow them in browser settings)', true); return; }
    setLabel(on ? 'Notifications are on (tap to turn off)' : 'Notifications are off (tap to turn on)');
    btn.onclick = async () => {
        btn.disabled = true;
        try {
            if (on) await unsubscribePush();
            else {
                const r = await subscribePush(true);
                if (r !== 'granted') alert(r === 'denied' ? 'Notifications are blocked. Allow them in your browser settings.' : 'Could not turn on notifications.');
            }
        } catch (err) { console.error(err); alert('Could not change notifications.'); }
        refreshPushButton(btn);
    };
}

// =====================================================
// @MENTION (in groups)
// =====================================================
let mentionBox = null;

function setupMentions(input) {
    mentionBox = el('div', 'mention-box');
    mentionBox.hidden = true;
    document.body.appendChild(mentionBox);
    input.addEventListener('input', () => updateMentionBox(input));
    input.addEventListener('keydown', (e) => {
        if (mentionBox.hidden) return;
        const items = [...mentionBox.querySelectorAll('.mention-item')];
        let idx = items.findIndex(i => i.classList.contains('sel'));
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            idx = (idx + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
            items.forEach((it, i) => it.classList.toggle('sel', i === idx));
        } else if (e.key === 'Enter' || e.key === 'Tab') {
            if (idx >= 0) { e.preventDefault(); e.stopImmediatePropagation(); items[idx].click(); }
        } else if (e.key === 'Escape') {
            mentionBox.hidden = true;
        }
    }, true);
    input.addEventListener('blur', () => setTimeout(() => { if (mentionBox) mentionBox.hidden = true; }, 200));
}

// if "@something" is right before the cursor, show the member list
function updateMentionBox(input) {
    if (!isGroupChat() || !groupInfo) { mentionBox.hidden = true; return; }
    const before = input.value.slice(0, input.selectionStart);
    const m = before.match(/(?:^|\s)@([^\s@]{0,30})$/);
    if (!m) { mentionBox.hidden = true; return; }
    const q = m[1].toLowerCase();
    const list = groupInfo.members.filter(x => x.id !== currentUser.id && x.name.toLowerCase().includes(q)).slice(0, 8);
    if (!list.length) { mentionBox.hidden = true; return; }
    mentionBox.innerHTML = '';
    list.forEach((mem, i) => {
        const it = el('button', 'mention-item' + (i === 0 ? ' sel' : ''));
        it.type = 'button';
        it.appendChild(makeAvatar(mem.name, 'tiny', mem.avatar));
        it.appendChild(el('span', '', mem.name));
        it.addEventListener('mousedown', (e) => e.preventDefault());       // keep the focus on the input
        it.addEventListener('click', () => {
            const start = before.length - m[1].length - 1;                   // position of the '@'
            const after = input.value.slice(input.selectionStart);
            input.value = input.value.slice(0, start) + '@' + mem.name + ' ' + after;
            const pos = start + mem.name.length + 2;
            input.setSelectionRange(pos, pos);
            mentionPicks.set(mem.name, mem.id);
            mentionBox.hidden = true;
            input.focus();
        });
        mentionBox.appendChild(it);
    });
    const r = input.getBoundingClientRect();
    mentionBox.hidden = false;
    mentionBox.style.left = r.left + 'px';
    mentionBox.style.width = Math.min(320, r.width) + 'px';
    mentionBox.style.top = (r.top - mentionBox.offsetHeight - 8) + 'px';
}

// before sending: the ids of the "@Name" mentions still in the text
function collectMentions(text) {
    if (!isGroupChat()) return [];
    const ids = new Set();
    mentionPicks.forEach((id, name) => { if (text.includes('@' + name)) ids.add(id); });
    // also catch names typed by hand (the full name)
    if (groupInfo) groupInfo.members.forEach(mem => { if (mem.id !== currentUser.id && text.includes('@' + mem.name)) ids.add(mem.id); });
    return [...ids];
}

// color the "@Name" mentions (in messages that have them)
function highlightMentions(span, msg) {
    const names = (msg.mentions || []).map(id => id === currentUser.id ? (currentUser.name) : groupMemberName(id)).filter(n => n && n !== 'Member' && n !== 'You');
    if (!names.length) return;
    const walker = document.createTreeWalker(span, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(node => {
        let text = node.nodeValue;
        const frag = document.createDocumentFragment();
        let changed = false;
        while (true) {
            let best = -1, bestName = '';
            names.forEach(n => { const i = text.indexOf('@' + n); if (i !== -1 && (best === -1 || i < best)) { best = i; bestName = n; } });
            if (best === -1) break;
            changed = true;
            if (best > 0) frag.appendChild(document.createTextNode(text.slice(0, best)));
            frag.appendChild(el('span', 'mention' + (bestName === currentUser.name ? ' me' : ''), '@' + bestName));
            text = text.slice(best + bestName.length + 1);
        }
        if (!changed) return;
        if (text) frag.appendChild(document.createTextNode(text));
        node.parentNode.replaceChild(frag, node);
    });
}

// =====================================================
// POLL
// =====================================================
function openCreatePoll(groupId) {
    const box = openModal('Create poll');
    const form = el('div', 'group-form');
    const q = el('input', 'picker-search');
    q.type = 'text';
    q.placeholder = 'Ask a question...';
    q.maxLength = 300;
    form.appendChild(q);
    form.appendChild(el('div', 'count-note', 'Options'));
    const opts = el('div', 'poll-opts');
    form.appendChild(opts);
    const addOpt = (val) => {
        if (opts.children.length >= 10) return;
        const row = el('div', 'poll-opt-row');
        const inp = el('input', 'picker-search');
        inp.type = 'text';
        inp.placeholder = 'Option ' + (opts.children.length + 1);
        inp.maxLength = 100;
        inp.value = val || '';
        row.appendChild(inp);
        const x = el('button', 'icon-btn', '✕');
        x.type = 'button';
        x.title = 'Remove option';
        x.addEventListener('click', () => { if (opts.children.length > 2) row.remove(); });
        row.appendChild(x);
        opts.appendChild(row);
    };
    addOpt(); addOpt();
    const more = el('button', 'btn-sm ghost', '＋ Add option');
    more.type = 'button';
    more.addEventListener('click', () => addOpt());
    form.appendChild(more);
    const multiRow = el('label', 'fwd-row');
    const multi = el('input');
    multi.type = 'checkbox';
    multiRow.appendChild(multi);
    multiRow.appendChild(el('span', '', 'Allow multiple answers'));
    form.appendChild(multiRow);

    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', closeModal);
    const create = el('button', 'btn-sm', 'Send poll');
    create.type = 'button';
    create.addEventListener('click', async () => {
        const options = [...opts.querySelectorAll('input')].map(i => i.value.trim()).filter(Boolean);
        if (!q.value.trim()) { alert('Please write a question.'); return; }
        if (new Set(options).size < 2) { alert('Please add at least 2 different options.'); return; }
        create.disabled = true;
        try {
            const r = await postJSON('/api/polls', { group_id: groupId, question: q.value.trim(), options, multiple: multi.checked });
            if (!r.ok) { alert(r.message || 'Could not create poll.'); create.disabled = false; return; }
            closeModal();
            loadMessages(true);
        } catch (err) { console.error(err); create.disabled = false; }
    });
    actions.appendChild(cancel);
    actions.appendChild(create);
    form.appendChild(actions);
    box.appendChild(form);
    q.focus();
}

function renderPoll(msg) {
    const p = msg.poll;
    const card = el('div', 'poll-card');
    card.appendChild(el('div', 'poll-q', '📊 ' + p.question));
    card.appendChild(el('small', 'poll-sub', p.closed ? 'Poll closed' : (p.multiple ? 'Select one or more' : 'Select one')));
    const max = Math.max(1, ...p.counts);
    const total = p.counts.reduce((a, b) => a + b, 0);
    p.options.forEach((opt, i) => {
        const mine = p.mine.includes(i);
        const row = el('button', 'poll-opt' + (mine ? ' mine' : '') + (p.counts[i] === max && total ? ' top' : ''));
        row.type = 'button';
        row.disabled = p.closed;
        const pct = total ? Math.round(p.counts[i] / Math.max(1, p.voters) * 100) : 0;
        const bar = el('i', 'poll-bar');
        bar.style.width = (total ? Math.round(p.counts[i] / Math.max(1, p.voters) * 100) : 0) + '%';
        row.appendChild(bar);
        row.appendChild(el('span', 'poll-check', mine ? '✔' : ''));
        row.appendChild(el('span', 'poll-text', opt));
        row.appendChild(el('span', 'poll-count', p.counts[i] + (total ? ' · ' + pct + '%' : '')));
        row.addEventListener('click', (e) => {
            e.stopPropagation();
            let next;
            if (p.multiple) next = mine ? p.mine.filter(x => x !== i) : p.mine.concat(i);
            else next = mine ? [] : [i];
            votePoll(p.id, next);
        });
        card.appendChild(row);
    });
    const foot = el('div', 'poll-foot');
    foot.appendChild(el('small', '', p.voters + (p.voters === 1 ? ' vote' : ' votes')));
    const canClose = !p.closed && (p.created_by === currentUser.id || (groupInfo && groupInfo.group.my_role === 'admin'));
    if (canClose) {
        const c = el('button', 'poll-close', 'Close poll');
        c.type = 'button';
        c.addEventListener('click', async (e) => {
            e.stopPropagation();
            if (!confirm('Close this poll? No one will be able to vote after this.')) return;
            const r = await postJSON('/api/polls/' + p.id + '/close', {});
            if (!r.ok) alert(r.message || 'Could not close poll.'); else loadMessages(false);
        });
        foot.appendChild(c);
    }
    card.appendChild(foot);
    return card;
}

async function votePoll(pollId, options) {
    try {
        const r = await postJSON('/api/polls/' + pollId + '/vote', { options });
        if (!r.ok) { alert(r.message || 'Could not vote.'); return; }
        loadMessages(false);
    } catch (err) { console.error(err); }
}

// =====================================================
// SAVED MESSAGES
// =====================================================
async function toggleSave(msg) {
    try {
        const r = await postJSON('/api/messages/save', { message_id: msg.id, save: !msg.saved });
        if (!r.ok) { alert(r.message || 'Could not save.'); return; }
        showToast('Saved messages', msg.saved ? 'Removed from saved' : 'Saved ⭐ (find it with ⭐ in Chats)');
        loadMessages(false);
    } catch (err) { console.error(err); }
}

async function openSavedMessages() {
    const box = openModal('⭐ Saved messages');
    const body = el('div', 'saved-list');
    body.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(body);
    let data;
    try { data = await request('/api/messages/saved'); } catch (e) { data = {}; }
    if (!$('modalOverlay')) return;
    body.innerHTML = '';
    const list = data.saved || [];
    if (!list.length) { body.appendChild(el('p', 'muted-note', 'No saved messages yet. Open a message menu (⋮) and tap "⭐ Save".')); return; }
    list.forEach(m => {
        const row = el('button', 'saved-item');
        row.type = 'button';
        const where = m.group_id ? '👥 ' + (m.group_name || 'Group') : (friends.find(f => f.id === m.peer_id) || { name: 'Chat' }).name;
        const top = el('div', 'saved-top');
        top.appendChild(makeAvatar(m.sender_name, 'tiny', m.sender_avatar));
        top.appendChild(el('strong', '', m.sender_id === currentUser.id ? 'You' : m.sender_name));
        top.appendChild(el('small', '', '· ' + where + ' · ' + dayLabel(new Date(m.created_at))));
        row.appendChild(top);
        const text = el('div', 'saved-text');
        appendRich(text, shortText(m.message || attachLabel(m.attachment_type, m.attachment_name), 160));
        row.appendChild(text);
        row.addEventListener('click', async () => {
            closeModal();
            if (m.group_id) {
                const g = groups.find(x => x.id === m.group_id);
                if (!g) return;
                switchTab('chats');
                openGroup(g);
            } else {
                const f = friends.find(x => x.id === m.peer_id);
                if (!f) { alert('This chat is not available anymore.'); return; }
                switchTab('chats');
                openChat(f);
            }
            await new Promise(r => setTimeout(r, 600));
            jumpToMessage(m.id);
        });
        body.appendChild(row);
    });
}

// =====================================================
// GROUP CHAT
// =====================================================
async function loadGroups() {
    try {
        const data = await request('/api/groups');
        const next = data.groups || [];
        const changed = JSON.stringify(next) !== JSON.stringify(groups);
        groups = next;
        if (!changed) return;

        if (activeChat && activeChat.isGroup) {
            const g = groups.find(x => x.id === activeChat.id);
            if (!g) {                                                    // removed / left
                closeChat();
                showToast('Group', 'You are no longer in this group.');
            } else {
                activeChat.name = g.name;
                activeChat.photo = g.photo;
                activeChat.member_count = g.member_count;
                $('chatTitle').textContent = g.name;
                setAvatar($('chatAvatar'), g.name, g.photo);
                refreshChatHead();
            }
        }
        updateBadges();
        if (activeTab === 'chats' && redrawChats) redrawChats();
    } catch (err) { console.error(err); }
}

async function loadGroupInfo(groupId) {
    try {
        const data = await request('/api/groups/' + groupId);
        if (!activeChat || !activeChat.isGroup || activeChat.id !== groupId) return;
        if (!data.group) return;
        groupInfo = data;
        refreshChatHead();
        applyComposerPermission();
    } catch (err) { console.error(err); }
}

function groupMemberName(id) {
    if (id === currentUser.id) return 'You';
    const m = groupInfo && groupInfo.members.find(x => x.id === id);
    if (m) return m.name;
    const msg = currentMsgs.find(x => x.sender_id === id && x.sender_name);
    return msg ? msg.sender_name : 'Member';
}

function markGroupRead(groupId) {
    const g = groups.find(x => x.id === groupId);
    if (g && g.unread) {
        g.unread = 0;
        updateBadges();
        if (activeTab === 'chats' && redrawChats) redrawChats();
    }
    postJSON('/api/groups/' + groupId + '/read', {}).catch(console.error);
}

// close the text box if "only admins can send messages" is on
function applyComposerPermission() {
    const input = $('messageInput');
    const g = groupInfo && groupInfo.group;
    const locked = !!(isGroupChat() && g && g.send_permission === 'admins' && g.my_role !== 'admin');
    input.disabled = locked;
    input.placeholder = locked ? 'Only admins can send messages' : (isGroupChat() ? 'Type a message... (@ to mention)' : 'Type a message...');
    const pb = document.querySelector('.poll-btn');
    if (pb) pb.hidden = !isGroupChat();
    document.querySelector('.composer').classList.toggle('locked', locked);
}

// ---------- typing in group ----------
function onGroupTyping(d) {
    const map = groupTyping[d.group_id] || (groupTyping[d.group_id] = {});
    clearTimeout(map[d.from]);
    if (d.typing) map[d.from] = setTimeout(() => { delete map[d.from]; refreshTypingUI(); }, 4000);
    else delete map[d.from];
    refreshTypingUI();
}

function groupTypingNames(groupId) {
    const ids = Object.keys(groupTyping[groupId] || {}).map(Number);
    if (!ids.length) return '';
    const names = ids.map(id => {
        if (activeChat && activeChat.isGroup && activeChat.id === groupId) return groupMemberName(id).split(' ')[0];
        const f = friends.find(x => x.id === id);
        return f ? f.name.split(' ')[0] : 'Someone';
    });
    return names.length === 1 ? names[0] + ' is typing...' : names.length + ' people are typing...';
}

function notifyGroup(g, mentioned) {
    const who = (g.last_sender_name || '').split(' ')[0];
    const preview = (who ? who + ': ' : '') + (g.last_message || '');
    const short = preview.length > 70 ? preview.slice(0, 70) + '…' : preview;
    const open = () => { window.focus(); openGroup(g); };
    showToast((mentioned ? '@ You were mentioned · ' : '👥 ') + g.name, short, open);
    beep();
    try {
        if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
            const n = new Notification(g.name, { body: short, tag: 'talkfav-group-' + g.id });
            n.onclick = () => { open(); n.close(); };
        }
    } catch (e) {}
}

// ---------- header ⋯ menu ----------
function groupMenuItems() {
    const g = groups.find(x => x.id === activeChat.id);
    return [
        { label: 'ℹ️ Group info', action: () => openGroupInfo(activeChat.id) },
        { label: g && g.muted ? '🔔 Unmute notifications' : '🔕 Mute notifications', action: () => setGroupMute(activeChat.id, !(g && g.muted)) },
        { label: '📊 Create poll', action: () => openCreatePoll(activeChat.id) },
        { label: '⏳ Disappearing messages', action: openChatTimer },
        { label: '🎨 Wallpaper', action: openWallpaper },
        { label: '⏰ Schedule message', action: openSchedule },
        { label: '📤 Export chat', action: exportChat },
        { label: '🚪 Leave group', action: () => leaveGroup(activeChat.id), danger: true }
    ];
}

async function setGroupMute(groupId, muted) {
    try {
        const r = await postJSON('/api/groups/' + groupId + '/mute', { muted });
        if (!r.ok) { alert(r.message || 'Could not change notifications.'); return false; }
        const g = groups.find(x => x.id === groupId);
        if (g) g.muted = muted;
        updateBadges();
        if (activeTab === 'chats' && redrawChats) redrawChats();
        showToast('Notifications', muted ? 'Group muted 🔕' : 'Group unmuted 🔔');
        return true;
    } catch (err) { console.error(err); return false; }
}

async function leaveGroup(groupId) {
    const g = groups.find(x => x.id === groupId);
    if (!confirm('Leave "' + (g ? g.name : 'this group') + '"? You won\u2019t get its messages anymore.')) return;
    try {
        const r = await postJSON('/api/groups/' + groupId + '/leave', {});
        if (!r.ok) { alert(r.message || 'Could not leave the group.'); return; }
        closeModal();
        if (activeChat && activeChat.isGroup && activeChat.id === groupId) closeChat();
        loadGroups();
    } catch (err) { console.error(err); }
}

// ---------- friend picker list (create / add members) ----------
function friendPicker(container, excludeIds, onChange) {
    const chosen = new Set();
    const search = el('input', 'picker-search');
    search.type = 'text';
    search.placeholder = 'Search friends...';
    container.appendChild(search);
    const list = el('div', 'fwd-list picker-list');
    container.appendChild(list);
    const draw = () => {
        list.innerHTML = '';
        const q = search.value.trim().toLowerCase();
        const shown = friends.filter(f => !excludeIds.includes(f.id) && f.name.toLowerCase().includes(q))
            .sort((a, b) => a.name.localeCompare(b.name));
        if (!shown.length) { list.appendChild(el('p', 'fwd-empty', friends.length ? 'No friends to show.' : 'Add some friends first.')); return; }
        shown.forEach(f => {
            const row = el('label', 'fwd-row');
            const cb = el('input');
            cb.type = 'checkbox';
            cb.checked = chosen.has(f.id);
            cb.addEventListener('change', () => { if (cb.checked) chosen.add(f.id); else chosen.delete(f.id); onChange(chosen); });
            row.appendChild(cb);
            row.appendChild(makeAvatar(f.name, '', f.avatar));
            row.appendChild(el('span', '', f.name));
            list.appendChild(row);
        });
    };
    search.addEventListener('input', draw);
    draw();
    return chosen;
}

// ---------- Create Group ----------
function openCreateGroup() {
    const box = openModal('New group');
    const form = el('div', 'group-form');
    const name = el('input', 'picker-search');
    name.type = 'text';
    name.placeholder = 'Group name';
    name.maxLength = 100;
    const desc = el('textarea', 'report-details');
    desc.placeholder = 'Description (optional)';
    desc.maxLength = 500;
    form.appendChild(name);
    form.appendChild(desc);
    form.appendChild(el('div', 'count-note', 'Add members'));

    const create = el('button', 'btn-sm', 'Create');
    create.type = 'button';
    create.disabled = true;
    const update = (set) => {
        create.disabled = !name.value.trim() || set.size === 0;
        create.textContent = set.size ? 'Create (' + (set.size + 1) + ' members)' : 'Create';
    };
    const chosen = friendPicker(form, [], update);
    name.addEventListener('input', () => update(chosen));

    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', closeModal);
    create.addEventListener('click', async () => {
        create.disabled = true;
        try {
            const r = await postJSON('/api/groups', { name: name.value.trim(), description: desc.value.trim(), member_ids: [...chosen] });
            if (!r.ok) { alert(r.message || 'Could not create group.'); update(chosen); return; }
            closeModal();
            await loadGroups();
            const g = groups.find(x => x.id === r.group_id);
            if (g) { switchTab('chats'); openGroup(g); }
        } catch (err) { console.error(err); update(chosen); }
    });
    actions.appendChild(cancel);
    actions.appendChild(create);
    form.appendChild(actions);
    box.appendChild(form);
    name.focus();
}

// ---------- Add Members ----------
function openAddMembers(groupId, memberIds) {
    const box = openModal('Add members');
    const form = el('div', 'group-form');
    const add = el('button', 'btn-sm', 'Add');
    add.type = 'button';
    add.disabled = true;
    const chosen = friendPicker(form, memberIds, (set) => {
        add.disabled = set.size === 0;
        add.textContent = set.size ? 'Add (' + set.size + ')' : 'Add';
    });
    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Back');
    cancel.type = 'button';
    cancel.addEventListener('click', () => openGroupInfo(groupId));
    add.addEventListener('click', async () => {
        add.disabled = true;
        try {
            const r = await postJSON('/api/groups/' + groupId + '/members/add', { user_ids: [...chosen] });
            if (!r.ok) { alert(r.message || 'Could not add members.'); add.disabled = false; return; }
            openGroupInfo(groupId);
        } catch (err) { console.error(err); add.disabled = false; }
    });
    actions.appendChild(cancel);
    actions.appendChild(add);
    form.appendChild(actions);
    box.appendChild(form);
}

// upload the image to Cloudinary and return the URL (group photo)
async function uploadImageFile(file, label) {
    if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
    if (file.size > UPLOAD_LIMIT_MB.image * 1024 * 1024) throw new Error('Image is too large. Max ' + UPLOAD_LIMIT_MB.image + ' MB.');
    const sig = await postJSON('/api/upload/sign', { kind: 'image', size: file.size, name: file.name });
    if (!sig.ok) throw new Error(sig.message || 'Upload not allowed');
    const form = new FormData();
    form.append('file', file);
    Object.entries(sig.fields).forEach(([k, v]) => form.append(k, v));
    const item = { setProgress(p) { if (label) label.textContent = p < 100 ? 'Uploading ' + p + '%' : 'Saving...'; } };
    return xhrUpload(sig.uploadUrl, form, item);
}

// ---------- Group Info (photo, name, members, admins, settings) ----------
async function openGroupInfo(groupId) {
    const box = openModal('Group info');
    const body = el('div', 'profile-view group-info');
    body.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(body);
    let data;
    try { data = await request('/api/groups/' + groupId); } catch (e) { data = {}; }
    if (!$('modalOverlay')) return;
    body.innerHTML = '';
    if (!data.group) { body.appendChild(el('p', 'muted-note', data.message || 'Group not found.')); return; }
    const g = data.group;
    const members = data.members || [];
    const isAdmin = g.my_role === 'admin';
    const canEdit = isAdmin || g.edit_permission === 'all';
    const canAdd = isAdmin || g.add_permission === 'all';
    if (activeChat && activeChat.isGroup && activeChat.id === groupId) { groupInfo = data; applyComposerPermission(); refreshChatHead(); }

    // ---- photo + name ----
    const top = el('div', 'pv-top');
    const photoWrap = el('div', 'avatar-edit');
    photoWrap.appendChild(makeAvatar(g.name, 'xl', g.photo));
    if (canEdit) {
        const file = el('input');
        file.type = 'file';
        file.accept = 'image/*';
        file.hidden = true;
        const cam = el('button', 'cam-btn', '📷');
        cam.type = 'button';
        cam.title = 'Change group photo';
        cam.addEventListener('click', () => file.click());
        const prog = el('small', 'muted-note');
        file.addEventListener('change', async () => {
            if (!file.files[0]) return;
            try {
                const result = await uploadImageFile(file.files[0], prog);
                const r = await postJSON('/api/groups/' + groupId + '/photo', { url: result.secure_url, public_id: result.public_id });
                if (!r.ok) throw new Error(r.message || 'Could not save photo');
                openGroupInfo(groupId);
            } catch (err) { alert(err.message); prog.textContent = ''; }
        });
        photoWrap.appendChild(cam);
        photoWrap.appendChild(file);
        top.appendChild(photoWrap);
        top.appendChild(prog);
    } else {
        top.appendChild(photoWrap);
    }
    top.appendChild(el('h3', '', g.name));
    top.appendChild(el('small', 'muted-note', members.length + ' members'));
    if (g.description) top.appendChild(el('p', 'group-desc', g.description));
    body.appendChild(top);

    const actionsTop = el('div', 'pv-actions');
    if (canEdit) {
        const edit = el('button', 'btn-sm ghost', '✏️ Edit name & description');
        edit.type = 'button';
        edit.addEventListener('click', () => openEditGroup(g));
        actionsTop.appendChild(edit);
        if (g.photo) {
            const rmp = el('button', 'btn-sm ghost', 'Remove photo');
            rmp.type = 'button';
            rmp.addEventListener('click', async () => {
                if (!confirm('Remove the group photo?')) return;
                const r = await postJSON('/api/groups/' + groupId + '/photo', {});
                if (!r.ok) alert(r.message || 'Could not remove photo.'); else openGroupInfo(groupId);
            });
            actionsTop.appendChild(rmp);
        }
    }
    if (actionsTop.children.length) body.appendChild(actionsTop);

    // ---- notification ----
    const muteRow = el('label', 'fwd-row setting-row');
    const mute = el('input');
    mute.type = 'checkbox';
    mute.checked = !!g.muted;
    mute.addEventListener('change', () => setGroupMute(groupId, mute.checked));
    muteRow.appendChild(mute);
    muteRow.appendChild(el('span', '', '🔕 Mute notifications from this group'));
    body.appendChild(muteRow);

    // ---- member list ----
    const head = el('div', 'members-head');
    head.appendChild(el('div', 'count-note', 'Members (' + members.length + ')'));
    if (canAdd) {
        const addBtn = el('button', 'btn-sm', '＋ Add members');
        addBtn.type = 'button';
        addBtn.addEventListener('click', () => openAddMembers(groupId, members.map(m => m.id)));
        head.appendChild(addBtn);
    }
    body.appendChild(head);
    const list = el('div', 'member-list');
    members.forEach(m => {
        const row = el('div', 'item member-row');
        const wrap = el('div', 'av-wrap clickable');
        wrap.appendChild(makeAvatar(m.name, '', m.avatar));
        if (m.online !== null) { const dot = el('i', 'status-dot'); dot.hidden = !m.online; wrap.appendChild(dot); }
        if (m.id !== currentUser.id) wrap.addEventListener('click', () => openProfile(m.id));
        row.appendChild(wrap);
        const info = el('div', 'item-body');
        info.appendChild(el('strong', '', m.id === currentUser.id ? m.name + ' (You)' : m.name));
        info.appendChild(el('small', '', m.id === g.created_by ? 'Group creator' : (m.role === 'admin' ? 'Admin' : 'Member')));
        row.appendChild(info);
        if (m.role === 'admin') row.appendChild(el('span', 'tag admin-tag', 'Admin'));

        // for admins: make admin / remove admin / remove from the group
        if (isAdmin && m.id !== currentUser.id) {
            const items = [];
            if (m.role === 'admin') {
                if (m.id !== g.created_by) items.push({ label: '⬇️ Remove as admin', action: () => setGroupAdmin(groupId, m, false) });
            } else {
                items.push({ label: '⭐ Make admin', action: () => setGroupAdmin(groupId, m, true) });
                items.push({ label: '➖ Remove from group', action: () => removeGroupMember(groupId, m), danger: true });
            }
            if (items.length) {
                const more = el('button', 'icon-btn more-btn', '⋯');
                more.type = 'button';
                more.addEventListener('click', (e) => { e.stopPropagation(); openActionMenu(more, items); });
                row.appendChild(more);
            }
        }
        list.appendChild(row);
    });
    body.appendChild(list);

    // ---- Group Admin Permissions (admins only) ----
    if (isAdmin) {
        const set = el('div', 'group-settings');
        set.appendChild(el('div', 'count-note', 'Admin settings'));
        const opt = (key, label) => {
            const row = el('div', 'setting-line');
            row.appendChild(el('span', '', label));
            const sel = el('select', 'setting-select');
            [['admins', 'Only admins'], ['all', 'All members']].forEach(([v, t]) => {
                const o = el('option', '', t);
                o.value = v;
                if (g[key] === v) o.selected = true;
                sel.appendChild(o);
            });
            sel.addEventListener('change', async () => {
                const r = await postJSON('/api/groups/' + groupId + '/settings', { [key]: sel.value });
                if (!r.ok) { alert(r.message || 'Could not save.'); sel.value = g[key]; return; }
                g[key] = sel.value;
                showToast('Settings', 'Saved ✓');
            });
            row.appendChild(sel);
            set.appendChild(row);
        };
        opt('add_permission', 'Who can add members');
        opt('edit_permission', 'Who can edit group info');
        opt('send_permission', 'Who can send messages');
        body.appendChild(set);
    }

    // ---- Leave ----
    const leave = el('button', 'btn-sm danger leave-btn', '🚪 Leave group');
    leave.type = 'button';
    leave.addEventListener('click', () => leaveGroup(groupId));
    body.appendChild(leave);
}

function openEditGroup(g) {
    const box = openModal('Edit group');
    const form = el('div', 'group-form');
    const name = el('input', 'picker-search');
    name.type = 'text';
    name.value = g.name;
    name.maxLength = 100;
    const desc = el('textarea', 'report-details');
    desc.value = g.description || '';
    desc.placeholder = 'Description (optional)';
    desc.maxLength = 500;
    form.appendChild(name);
    form.appendChild(desc);
    const actions = el('div', 'fwd-actions');
    const back = el('button', 'btn-sm ghost', 'Back');
    back.type = 'button';
    back.addEventListener('click', () => openGroupInfo(g.id));
    const save = el('button', 'btn-sm', 'Save');
    save.type = 'button';
    save.addEventListener('click', async () => {
        if (!name.value.trim()) { alert('Group name is required.'); return; }
        save.disabled = true;
        const r = await postJSON('/api/groups/' + g.id + '/update', { name: name.value.trim(), description: desc.value.trim() });
        if (!r.ok) { alert(r.message || 'Could not save.'); save.disabled = false; return; }
        openGroupInfo(g.id);
    });
    actions.appendChild(back);
    actions.appendChild(save);
    form.appendChild(actions);
    box.appendChild(form);
}

async function setGroupAdmin(groupId, member, makeAdmin) {
    if (!confirm(makeAdmin ? 'Make ' + member.name + ' an admin?' : 'Remove ' + member.name + ' as admin?')) return;
    const r = await postJSON('/api/groups/' + groupId + '/admins', { user_id: member.id, admin: makeAdmin });
    if (!r.ok) alert(r.message || 'Could not change admin.');
    openGroupInfo(groupId);
}

async function removeGroupMember(groupId, member) {
    if (!confirm('Remove ' + member.name + ' from the group?')) return;
    const r = await postJSON('/api/groups/' + groupId + '/members/remove', { user_id: member.id });
    if (!r.ok) alert(r.message || 'Could not remove member.');
    openGroupInfo(groupId);
}

// =====================================================
// FRIEND SYSTEM: profile, remove, block, report, last seen
// =====================================================

// "Last seen 5 min ago"
function lastSeenText(ts) {
    if (!ts) return '';
    const d = new Date(ts);
    if (isNaN(d)) return '';
    const sec = (Date.now() - d.getTime()) / 1000;
    if (sec < 60) return 'Last seen just now';
    if (sec < 3600) return 'Last seen ' + Math.floor(sec / 60) + ' min ago';
    if (sec < 86400) return 'Last seen ' + Math.floor(sec / 3600) + ' h ago';
    if (sec < 2 * 86400) return 'Last seen yesterday';
    return 'Last seen ' + d.toLocaleDateString([], { day: 'numeric', month: 'short' });
}

// a small menu (looks like the message ⋯ menu)
// if a menu label starts with an emoji, replace it with a line icon
function menuIconFor(text) {
    const t = text.toLowerCase();
    const rules = [
        [/^reply/, 'reply'], [/^forward/, 'forward'], [/^copy/, 'copy'], [/^edit/, 'pencil'],
        [/^unpin/, 'pin'], [/^pin/, 'pin'], [/^unsave|^save/, 'star'], [/^seen by/, 'eye'],
        [/^unsend/, 'undo'], [/^delete/, 'trash'], [/unmute/, 'bell'], [/mute/, 'bellOff'],
        [/unarchive/, 'upload'], [/archive/, 'archive'], [/disappearing/, 'timer'], [/wallpaper/, 'palette'],
        [/schedule/, 'clock'], [/export/, 'download'], [/poll/, 'poll'], [/leave/, 'door'],
        [/view profile|profile/, 'user'], [/report/, 'flag'], [/unblock/, 'block'], [/block/, 'block'],
        [/remove as admin/, 'userMinus'], [/make admin/, 'crown'], [/remove friend|remove from group/, 'userMinus'],
        [/add member/, 'userPlus'], [/group info/, 'info'], [/location/, 'mapPin'], [/photo|video|file/, 'image'],
        [/members/, 'users'], [/close/, 'x'], [/^select/, 'check'], [/favorite/, 'star']
    ];
    const hit = rules.find(([re]) => re.test(t));
    return hit ? hit[1] : null;
}
function stripLeadingEmoji(label) {
    return String(label).replace(/^[^\p{L}\p{N}]+/u, '').trim() || String(label);
}
function menuItemButton(item) {
    const text = stripLeadingEmoji(item.label);
    const b = el('button', 'msg-menu-item' + (item.danger ? ' danger' : ''));
    b.type = 'button';
    const name = menuIconFor(text);
    if (name) b.appendChild(icon(name, 'mi'));
    b.appendChild(el('span', '', text));
    return b;
}

function openActionMenu(anchor, items) {
    closeMsgMenu();
    menuOpenedAt = Date.now();
    msgMenu = el('div', 'msg-menu');
    items.forEach(item => {
        const b = menuItemButton(item);
        b.addEventListener('click', (e) => { e.stopPropagation(); closeMsgMenu(); item.action(); });
        msgMenu.appendChild(b);
    });
    document.body.appendChild(msgMenu);
    const r = anchor.getBoundingClientRect();
    const m = msgMenu.getBoundingClientRect();
    let top = r.bottom + 4;
    if (top + m.height > window.innerHeight - 8) top = r.top - m.height - 4;
    const left = Math.max(8, Math.min(r.right - m.width, window.innerWidth - m.width - 8));
    msgMenu.style.top = top + 'px';
    msgMenu.style.left = left + 'px';
}

function friendMenuItems(user, relation) {
    const items = [{ label: '👤 View profile', action: () => openProfile(user.id) }];
    if (relation === 'friend') items.push({ label: '➖ Remove friend', action: () => removeFriend(user) });
    items.push({ label: '🚫 Block', action: () => blockUser(user), danger: true });
    items.push({ label: '⚠️ Report', action: () => openReport(user), danger: true });
    return items;
}

// close the chat and go back to the empty screen (after remove / block)
function closeChat() {
    sendTyping(false);
    stopRecording(true);
    if (composeMode) cancelCompose();
    closeSearch();
    activeChat = null;
    groupInfo = null;
    applyComposerPermission();
    lastMsgKey = null;
    currentMsgs = [];
    pinnedList = [];
    hasMoreOlder = false;
    clearInterval(pollTimer);
    $('messageContainer').innerHTML = '';
    $('chatSection').hidden = true;
    $('chatEmpty').hidden = false;
    $('app').classList.remove('chat-open');
    renderPinnedBar();
    if (activeTab === 'chats' && redrawChats) redrawChats();
}

async function removeFriend(user) {
    if (!confirm('Remove ' + user.name + ' from your friends? Your old messages will stay, but you won\u2019t be able to message or call until you\u2019re friends again.')) return false;
    try {
        const r = await postJSON('/api/friends/unfriend', { friend_id: user.id });
        if (!r.ok) { alert(r.message || 'Could not remove friend.'); return false; }
        if (activeChat && activeChat.id === user.id) closeChat();
        refreshAfterFriendAction();
        return true;
    } catch (err) { console.error(err); return false; }
}

async function blockUser(user) {
    if (!confirm('Block ' + user.name + '?\n\nThey won\u2019t be able to message you, call you, send you a friend request or find you in search. They will also be removed from your friends.')) return false;
    try {
        const r = await postJSON('/api/users/block', { user_id: user.id });
        if (!r.ok) { alert(r.message || 'Could not block.'); return false; }
        if (activeChat && activeChat.id === user.id) closeChat();
        closeModal();
        refreshAfterFriendAction();
        showToast('Blocked', user.name + ' has been blocked.');
        return true;
    } catch (err) { console.error(err); return false; }
}

async function unblockUser(user) {
    if (!confirm('Unblock ' + user.name + '? You\u2019ll need to send a new friend request to chat again.')) return false;
    try {
        const r = await postJSON('/api/users/unblock', { user_id: user.id });
        if (!r.ok) { alert(r.message || 'Could not unblock.'); return false; }
        showToast('Unblocked', user.name + ' has been unblocked.');
        return true;
    } catch (err) { console.error(err); return false; }
}

// ---------- popup (profile / report) ----------
function closeModal() {
    const m = $('modalOverlay');
    if (m) m.remove();
}

function openModal(title) {
    closeModal();
    closeMsgMenu();
    const overlay = el('div', 'fwd-overlay');
    overlay.id = 'modalOverlay';
    const box = el('div', 'fwd-box modal-box');
    const head = el('div', 'modal-head');
    head.appendChild(el('h3', '', stripLeadingEmoji(title)));
    const x = iconBtn('icon-btn', 'x', 'Close');
    x.addEventListener('click', closeModal);
    head.appendChild(x);
    box.appendChild(head);
    overlay.appendChild(box);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
    document.body.appendChild(overlay);
    return box;
}

// ---------- User Profile View ----------
async function openProfile(userId) {
    const box = openModal('Profile');
    const body = el('div', 'profile-view');
    body.appendChild(el('p', 'muted-note', 'Loading...'));
    box.appendChild(body);
    try {
        const data = await request('/api/users/' + userId + '/profile');
        if (!$('modalOverlay')) return;                                  // already turned it off
        body.innerHTML = '';
        if (!data.user) { body.appendChild(el('p', 'muted-note', data.message || 'User not found.')); return; }
        const u = data.user;
        const rel = data.relation;

        const coverBox = el('div', 'cover-box pv-cover');
        paintCover(coverBox, u.cover);
        body.appendChild(coverBox);

        const top = el('div', 'pv-top');
        top.appendChild(makeAvatar(u.name, 'xl', u.avatar));
        top.appendChild(el('h3', '', u.name));
        if (u.username) top.appendChild(el('div', 'profile-username', '@' + u.username));
        if (u.bio) top.appendChild(el('p', 'profile-bio', u.bio));
        if (u.links && u.links.length) top.appendChild(profileLinks(u.links));
        let status = '';
        if (rel === 'friend') status = u.online ? 'Online' : (lastSeenText(u.last_seen_at) || 'Offline');
        else if (rel === 'blocked') status = 'Blocked';
        if (status) top.appendChild(el('small', u.online && rel === 'friend' ? 'online-now' : 'muted-note', status));
        body.appendChild(top);

        const rows = el('div', 'info-rows');
        const addRow = (k, v) => { if (!v) return; const r = el('div', 'info-row'); r.appendChild(el('span', '', k)); r.appendChild(el('b', '', v)); rows.appendChild(r); };
        addRow('Email', u.email);
        addRow('Country', u.country);
        addRow('Member since', u.created_at ? new Date(u.created_at).toLocaleDateString([], { month: 'long', year: 'numeric' }) : '');
        body.appendChild(rows);

        // Mutual Friends
        if (rel !== 'self') {
            const mf = data.mutual || [];
            const mbox = el('div', 'mutual-box');
            mbox.appendChild(el('div', 'count-note', mf.length ? mf.length + ' mutual friend' + (mf.length > 1 ? 's' : '') : 'No mutual friends'));
            if (mf.length) {
                const strip = el('div', 'mutual-list');
                mf.slice(0, 12).forEach(m => {
                    const chip = el('div', 'mutual-chip');
                    chip.appendChild(makeAvatar(m.name, '', m.avatar));
                    chip.appendChild(el('span', '', m.name.split(' ')[0]));
                    chip.title = m.name;
                    strip.appendChild(chip);
                });
                mbox.appendChild(strip);
            }
            body.appendChild(mbox);
        }

        // buttons depending on the relationship
        const actions = el('div', 'pv-actions');
        const btn = (label, cls, fn) => { const b = el('button', 'btn-sm ' + cls, label); b.type = 'button'; b.addEventListener('click', () => fn(b)); actions.appendChild(b); return b; };
        const reopen = (ok) => { if (ok) openProfile(userId); };
        const userObj = { id: u.id, name: u.name };
        if (rel === 'friend') {
            btn('💬 Message', '', () => { const f = friends.find(x => x.id === u.id); closeModal(); if (f) openChat(f); });
            btn('Remove friend', 'ghost', async () => { if (await removeFriend(userObj)) reopen(true); });
        } else if (rel === 'sent') {
            btn('Cancel request', 'ghost', async (b) => reopen(await cancelRequest(u.id, b)));
        } else if (rel === 'received') {
            btn('Accept', 'green', async (b) => reopen(await acceptRequest(data.request_id, b)));
            btn('Reject', 'ghost', async (b) => reopen(await rejectRequest(u.id, b)));
        } else if (rel === 'none') {
            btn('Add Friend', '', async (b) => reopen(await sendRequest(u.id, b)));
        }
        if (rel === 'blocked') {
            btn('Unblock', 'ghost', async () => reopen(await unblockUser(userObj)));
        } else if (rel !== 'self') {
            btn('Block', 'danger', () => blockUser(userObj));
            btn('Report', 'danger', () => openReport(userObj));
        }
        if (actions.children.length) body.appendChild(actions);
    } catch (err) {
        console.error(err);
        body.innerHTML = '';
        body.appendChild(el('p', 'muted-note', 'Could not load profile.'));
    }
}

// ---------- Report User ----------
function openReport(user) {
    const box = openModal('Report ' + user.name);
    const form = el('div', 'report-form');
    form.appendChild(el('p', 'muted-note', 'Why are you reporting this user? Reports are private.'));
    const reasons = [['spam', 'Spam or scam'], ['harassment', 'Harassment or bullying'], ['fake', 'Fake account'], ['inappropriate', 'Inappropriate content'], ['other', 'Something else']];
    let chosen = '';
    const send = el('button', 'btn-sm danger', 'Send report');
    send.type = 'button';
    send.disabled = true;
    reasons.forEach(([key, label]) => {
        const row = el('label', 'fwd-row');
        const r = el('input');
        r.type = 'radio';
        r.name = 'reportReason';
        r.addEventListener('change', () => { chosen = key; send.disabled = false; });
        row.appendChild(r);
        row.appendChild(el('span', '', label));
        form.appendChild(row);
    });
    const details = el('textarea', 'report-details');
    details.placeholder = 'More details (optional)';
    details.maxLength = 1000;
    form.appendChild(details);
    const alsoRow = el('label', 'fwd-row');
    const also = el('input');
    also.type = 'checkbox';
    alsoRow.appendChild(also);
    alsoRow.appendChild(el('span', '', 'Also block ' + user.name));
    form.appendChild(alsoRow);

    const actions = el('div', 'fwd-actions');
    const cancel = el('button', 'btn-sm ghost', 'Cancel');
    cancel.type = 'button';
    cancel.addEventListener('click', closeModal);
    send.addEventListener('click', async () => {
        send.disabled = true;
        try {
            const r = await postJSON('/api/users/report', { user_id: user.id, reason: chosen, details: details.value });
            if (!r.ok) { alert(r.message || 'Could not send report.'); send.disabled = false; return; }
            closeModal();
            showToast('Report sent', 'Thanks for letting us know.');
            if (also.checked) {
                const b = await postJSON('/api/users/block', { user_id: user.id });
                if (b.ok) {
                    if (activeChat && activeChat.id === user.id) closeChat();
                    refreshAfterFriendAction();
                }
            }
        } catch (err) { console.error(err); send.disabled = false; }
    });
    actions.appendChild(cancel);
    actions.appendChild(send);
    form.appendChild(actions);
    box.appendChild(form);
}

// =====================================================
// FILE SHARING: photos, video, voice, PDF, documents
// =====================================================
const UPLOAD_LIMIT_MB = { image: 10, video: 50, audio: 10, file: 10 };   // kept in line with the server
const KIND_NAME = { image: 'photos', video: 'videos', audio: 'audio', file: 'files' };

function fileKind(file) {
    const t = file.type || '';
    if (t.startsWith('image/')) return 'image';
    if (t.startsWith('video/')) return 'video';
    if (t.startsWith('audio/')) return 'audio';
    return 'file';
}

function fmtSize(bytes) {
    if (!bytes) return '';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' KB';
    return (bytes / 1024 / 1024).toFixed(1) + ' MB';
}

function fmtDuration(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
}

function fileIcon(name) {
    const ext = ((name || '').match(/\.([a-z0-9]+)$/i) || [, ''])[1].toLowerCase();
    if (ext === 'pdf') return '📕';
    if (['doc', 'docx', 'odt', 'rtf'].includes(ext)) return '📘';
    if (['xls', 'xlsx', 'csv', 'ods'].includes(ext)) return '📗';
    if (['ppt', 'pptx', 'odp'].includes(ext)) return '📙';
    if (['zip', 'rar', '7z', 'tar', 'gz'].includes(ext)) return '📦';
    if (['txt', 'md'].includes(ext)) return '📄';
    return '📎';
}

function attachLabel(type, name) {
    if (type === 'gif') return '🎞️ GIF';
    if (type === 'sticker') return '🧸 Sticker';
    if (type === 'location') return '📍 Location';
    if (type === 'image') return '📷 Photo';
    if (type === 'video') return '🎬 Video';
    if (type === 'audio') return (name || '').startsWith('voice-') ? '🎤 Voice message' : '🎵 Audio';
    if (type === 'file') return '📎 ' + (name || 'File');
    return '';
}

// the text if there is any, otherwise the file name (for reply / pin / forward previews)
function previewText(m) {
    return m.message || attachLabel(m.attachment_type, m.attachment_name);
}

// Cloudinary URLs take transformations after "/upload/": resizing, changing the format
function cldUrl(url, transform, ext) {
    let u = transform ? url.replace('/upload/', '/upload/' + transform + '/') : url;
    if (ext) u = u.replace(/\.[a-z0-9]+$/i, '') + '.' + ext;
    return u;
}

// download link: fl_attachment on images/video/audio = the browser saves it instead of opening it
function downloadUrl(msg) {
    if (msg.attachment_type === 'file') return msg.attachment_url;
    return cldUrl(msg.attachment_url, 'fl_attachment');
}

function renderAttachment(msg) {
    const type = msg.attachment_type;
    const wrap = el('div', 'att');

    // Sticker: a big 3D image, no bubble
    if (type === 'sticker') {
        const img = el('img', 'att-sticker');
        img.src = msg.attachment_url;
        img.alt = 'Sticker';
        wrap.appendChild(img);
        return wrap;
    }
    // Location: a small map + a link to open it in Google Maps
    if (type === 'location') {
        wrap.appendChild(locationCard(msg.attachment_name));
        return wrap;
    }
    // GIF: just the image (from Tenor / GIPHY)
    if (type === 'gif') {
        const img = el('img', 'att-gif');
        img.src = msg.attachment_url;
        img.alt = msg.attachment_name || 'GIF';
        img.loading = 'lazy';
        img.referrerPolicy = 'no-referrer';
        wrap.appendChild(img);
        return wrap;
    }

    if (type === 'image') {
        const img = el('img', 'att-img');
        img.src = cldUrl(msg.attachment_url, 'c_limit,w_600,q_auto,f_auto');    // small, loads fast
        img.alt = msg.attachment_name || 'Photo';
        img.loading = 'lazy';
        img.addEventListener('click', (e) => { e.stopPropagation(); openLightbox(msg); });
        wrap.appendChild(img);
    } else if (type === 'video') {
        const v = document.createElement('video');
        v.className = 'att-video';
        v.controls = true;
        v.preload = 'metadata';
        v.playsInline = true;
        v.src = cldUrl(msg.attachment_url, 'q_auto', 'mp4');                  // plays on every phone
        v.poster = cldUrl(msg.attachment_url, 'so_0,c_limit,w_600', 'jpg');
        wrap.appendChild(v);
    } else if (type === 'audio') {
        const box = el('div', 'att-audio');
        box.appendChild(el('span', 'att-audio-icon', (msg.attachment_name || '').startsWith('voice-') ? '🎤' : '🎵'));
        const a = document.createElement('audio');
        a.controls = true;
        a.preload = 'none';
        a.src = cldUrl(msg.attachment_url, null, 'mp3');                      // iPhone can play it too
        box.appendChild(a);
        wrap.appendChild(box);
    } else {
        const card = el('a', 'att-file');
        card.href = msg.attachment_url;
        card.target = '_blank';
        card.rel = 'noopener';
        card.appendChild(el('span', 'att-file-icon', fileIcon(msg.attachment_name)));
        const info = el('span', 'att-file-info');
        info.appendChild(el('strong', '', msg.attachment_name || 'File'));
        info.appendChild(el('small', '', fmtSize(msg.attachment_size) + ' · Tap to open'));
        card.appendChild(info);
        card.addEventListener('click', (e) => e.stopPropagation());
        wrap.appendChild(card);
    }

    // ⬇ Download on every file
    const meta = el('div', 'att-meta');
    const parts = [];
    if (type === 'audio' && msg.attachment_duration) parts.push(fmtDuration(msg.attachment_duration));
    if (type !== 'file' && msg.attachment_size) parts.push(fmtSize(msg.attachment_size));
    meta.appendChild(el('span', '', parts.join(' · ')));
    const dl = el('a', 'att-dl', '⬇ Download');
    dl.href = downloadUrl(msg);
    dl.target = '_blank';
    dl.rel = 'noopener';
    dl.addEventListener('click', (e) => e.stopPropagation());
    meta.appendChild(dl);
    wrap.appendChild(meta);
    return wrap;
}

// ---------- Image Preview (view it large) ----------
function closeLightbox() {
    const lb = $('lightbox');
    if (lb) lb.remove();
}

function openLightbox(msg) {
    closeLightbox();
    const ov = el('div', 'lightbox');
    ov.id = 'lightbox';
    const bar = el('div', 'lb-bar');
    bar.appendChild(el('span', 'lb-name', msg.attachment_name || 'Photo'));
    const dl = el('a', 'lb-btn', '⬇ Download');
    dl.href = downloadUrl(msg);
    const x = el('button', 'lb-btn', '✕');
    x.type = 'button';
    x.title = 'Close';
    x.addEventListener('click', closeLightbox);
    bar.appendChild(dl);
    bar.appendChild(x);
    const img = el('img', 'lb-img');
    img.src = cldUrl(msg.attachment_url, 'q_auto,f_auto');
    img.alt = msg.attachment_name || 'Photo';
    ov.appendChild(bar);
    ov.appendChild(img);
    ov.addEventListener('click', (e) => { if (e.target === ov) closeLightbox(); });
    document.body.appendChild(ov);
}

// ---------- Upload (with progress) ----------
function addUploadItem(name) {
    const tray = $('uploadTray');
    tray.hidden = false;
    const row = el('div', 'up-item');
    const top = el('div', 'up-top');
    top.appendChild(el('span', 'up-name', shortText(name, 40)));
    const pct = el('span', 'up-pct', '0%');
    top.appendChild(pct);
    const x = el('button', 'up-cancel', '✕');
    x.type = 'button';
    x.title = 'Cancel';
    top.appendChild(x);
    const bar = el('div', 'up-bar');
    const fill = el('i');
    bar.appendChild(fill);
    row.appendChild(top);
    row.appendChild(bar);
    tray.appendChild(row);

    const item = {
        cancelled: false,
        abort: null,
        setProgress(p) { fill.style.width = p + '%'; pct.textContent = p < 100 ? p + '%' : 'Sending...'; },
        done() { row.remove(); if (!tray.children.length) tray.hidden = true; },
        fail(msg) { row.classList.add('failed'); pct.textContent = 'Failed'; row.title = msg; }
    };
    x.addEventListener('click', () => {
        item.cancelled = true;
        if (item.abort) item.abort();
        item.done();
    });
    return item;
}

function xhrUpload(url, form, item) {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('POST', url);
        xhr.upload.onprogress = (e) => { if (e.lengthComputable) item.setProgress(Math.round(e.loaded / e.total * 100)); };
        xhr.onload = () => {
            let data = {};
            try { data = JSON.parse(xhr.responseText); } catch (e) {}
            if (xhr.status >= 200 && xhr.status < 300 && data.secure_url) resolve(data);
            else reject(new Error((data.error && data.error.message) || 'Upload failed'));
        };
        xhr.onerror = () => reject(new Error('Network error during upload'));
        xhr.onabort = () => reject(new Error('cancelled'));
        item.abort = () => xhr.abort();
        xhr.send(form);
    });
}

async function uploadAndSend(file, extra) {
    if (!activeChat) return;
    const kind = fileKind(file);
    const limit = UPLOAD_LIMIT_MB[kind];
    if (file.size > limit * 1024 * 1024) {
        alert('"' + file.name + '" is too large (' + fmtSize(file.size) + '). Max ' + limit + ' MB for ' + KIND_NAME[kind] + '.');
        return;
    }
    const target = chatTarget();                    // goes to the right place even if you switch chats during the upload
    const targetKey = chatKey(activeChat);
    const item = addUploadItem(file.name);
    try {
        // 1) a permission slip (signature) from the server
        const sig = await postJSON('/api/upload/sign', { kind, size: file.size, name: file.name });
        if (!sig.ok) throw new Error(sig.message || 'Upload not allowed');
        if (item.cancelled) return;

        // 2) straight from the browser to Cloudinary
        const form = new FormData();
        form.append('file', file);
        Object.entries(sig.fields).forEach(([k, v]) => form.append(k, v));
        const result = await xhrUpload(sig.uploadUrl, form, item);

        // 3) send it as a message
        const attachment = {
            url: result.secure_url,
            public_id: result.public_id,
            type: kind,
            name: file.name,
            size: result.bytes || file.size,
            mime: file.type,
            duration: (extra && extra.duration) || result.duration || null
        };
        const r = await postJSON('/api/messages/send', Object.assign({ message: '', attachment }, target));
        if (!r.ok) throw new Error(r.message || 'Could not send file');
        item.done();
        if (activeChat && chatKey(activeChat) === targetKey) loadMessages(true);
    } catch (err) {
        if (item.cancelled || err.message === 'cancelled') return;
        console.error(err);
        item.fail(err.message);
        alert('Could not send "' + file.name + '": ' + err.message);
    }
}

// several files one by one (in the order they were picked)
async function handleFiles(list) {
    const files = [...(list || [])].slice(0, 10);
    if (!files.length) return;
    if (!activeChat) { alert('Open a chat first.'); return; }
    if ((list.length || 0) > 10) alert('You can send up to 10 files at a time.');
    for (const f of files) await uploadAndSend(f);
}

// ---------- Voice Message ----------
let recorder = null;
let recChunks = [];
let recStart = 0;
let recTimer = null;
let recStream = null;
let recCancelled = false;
const REC_MAX_SEC = 120;                            // up to 2 minutes

function showRecordingBar(on) {
    $('recBar').hidden = !on;
    document.querySelector('.composer').classList.toggle('is-recording', on);
    clearInterval(recTimer);
    if (on) {
        const t = $('recTime');
        t.textContent = '0:00';
        recTimer = setInterval(() => {
            const sec = (Date.now() - recStart) / 1000;
            t.textContent = fmtDuration(sec);
            if (sec >= REC_MAX_SEC) stopRecording(false);
        }, 250);
    }
}

async function startRecording() {
    if (!activeChat) return;
    if (recorder && recorder.state === 'recording') return;
    if (!navigator.mediaDevices || !window.MediaRecorder) { alert('Voice recording is not supported in this browser.'); return; }
    try {
        recStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
        alert('Microphone permission is needed to record a voice message.');
        return;
    }
    const type = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'].find(t => MediaRecorder.isTypeSupported(t)) || '';
    recorder = new MediaRecorder(recStream, type ? { mimeType: type } : undefined);
    recChunks = [];
    recCancelled = false;
    const toChat = chatKey(activeChat);
    recorder.ondataavailable = (e) => { if (e.data && e.data.size) recChunks.push(e.data); };
    recorder.onstop = () => {
        recStream.getTracks().forEach(t => t.stop());               // turn off the mic (the red dot goes away)
        const secs = Math.round((Date.now() - recStart) / 1000);
        showRecordingBar(false);
        if (recCancelled || secs < 1 || !recChunks.length) return;
        if (!activeChat || chatKey(activeChat) !== toChat) return;   // do not send if you moved to another chat
        const mime = (recorder.mimeType || type || 'audio/webm').split(';')[0];
        const ext = mime.includes('mp4') ? 'm4a' : mime.includes('ogg') ? 'ogg' : 'webm';
        const file = new File(recChunks, 'voice-' + Date.now() + '.' + ext, { type: mime });
        uploadAndSend(file, { duration: secs });
    };
    recorder.start();
    recStart = Date.now();
    showRecordingBar(true);
}

function stopRecording(cancel) {
    if (!recorder || recorder.state === 'inactive') return;
    recCancelled = !!cancel;
    recorder.stop();
}

// ---------- Drag & Drop + Paste ----------
function setupDropAndPaste() {
    const chat = $('chatSection');
    let depth = 0;
    const hasFiles = (e) => e.dataTransfer && [...e.dataTransfer.types].includes('Files');
    chat.addEventListener('dragenter', (e) => { if (!hasFiles(e)) return; e.preventDefault(); depth++; chat.classList.add('drag-over'); });
    chat.addEventListener('dragover', (e) => { if (hasFiles(e)) e.preventDefault(); });
    chat.addEventListener('dragleave', () => { depth = Math.max(0, depth - 1); if (!depth) chat.classList.remove('drag-over'); });
    chat.addEventListener('drop', (e) => {
        if (!hasFiles(e)) return;
        e.preventDefault();
        depth = 0;
        chat.classList.remove('drag-over');
        handleFiles(e.dataTransfer.files);
    });
    // pasting a copied screenshot with Ctrl+V works too
    $('messageInput').addEventListener('paste', (e) => {
        const files = e.clipboardData && e.clipboardData.files;
        if (files && files.length) { e.preventDefault(); handleFiles(files); }
    });
}

function setupFileSharing() {
    const composer = document.querySelector('.composer');
    const input = $('messageInput');

    // 📎 pick files
    const picker = el('input');
    picker.type = 'file';
    picker.multiple = true;
    picker.hidden = true;
    picker.addEventListener('change', () => { handleFiles(picker.files); picker.value = ''; });
    composer.appendChild(picker);

    const attach = iconBtn('tool-btn', 'paperclip', 'Attach');
    attach.addEventListener('click', (e) => {
        e.stopPropagation();
        openActionMenu(attach, [
            { label: '📷 Photo, video or file', action: () => picker.click() },
            { label: '📍 Share my location', action: shareLocation }
        ]);
    });
    composer.insertBefore(attach, input);

    // 📊 poll (only shown in groups)
    const pollBtn = iconBtn('tool-btn poll-btn', 'poll', 'Create a poll');
    pollBtn.hidden = true;
    pollBtn.addEventListener('click', () => { if (isGroupChat()) openCreatePoll(activeChat.id); });
    composer.insertBefore(pollBtn, input);

    setupMentions(input);

    // 🎞️ GIF (shown if the server has a key)
    const gifBtn = el('button', 'tool-btn gif-btn', 'GIF');
    gifBtn.type = 'button';
    gifBtn.title = 'Send a GIF';
    gifBtn.setAttribute('aria-label', 'Send GIF');
    gifBtn.hidden = true;
    gifBtn.addEventListener('click', (e) => { e.stopPropagation(); toggleGifPanel(gifBtn); });
    composer.insertBefore(gifBtn, input);
    getConfig().then(cfg => { gifBtn.hidden = !cfg.gifEnabled; });

    // 🎤 voice
    const mic = iconBtn('tool-btn mic-btn', 'mic', 'Record voice message');
    mic.addEventListener('click', startRecording);
    composer.insertBefore(mic, input.nextSibling);

    // while recording: 🔴 0:12  ✕  ➤
    const rec = el('div', 'rec-bar');
    rec.id = 'recBar';
    rec.hidden = true;
    rec.appendChild(el('span', 'rec-dot'));
    const t = el('span', 'rec-time', '0:00');
    t.id = 'recTime';
    rec.appendChild(t);
    // small waveform
    const wave = el('span', 'rec-label');
    const bars = el('span', 'rec-wave');
    for (let i = 0; i < 18; i++) bars.appendChild(el('i'));
    wave.appendChild(bars);
    rec.appendChild(wave);
    const cancel = iconBtn('tool-btn', 'trash', 'Delete recording');
    cancel.addEventListener('click', () => stopRecording(true));
    const send = iconBtn('rec-send', 'send', 'Send voice message');
    send.addEventListener('click', () => stopRecording(false));
    rec.appendChild(cancel);
    rec.appendChild(send);
    composer.appendChild(rec);

    // where upload progress is shown (above the composer)
    const tray = el('div', 'upload-tray');
    tray.id = 'uploadTray';
    tray.hidden = true;
    composer.parentNode.insertBefore(tray, composer);

    setupDropAndPaste();
}

function convoUrl(params) {
    const base = activeChat.isGroup ? `/api/groups/${activeChat.id}/messages` : `/api/messages/${currentUser.id}/${activeChat.id}`;
    return base + '?' + new URLSearchParams(params);
}

// each message's "fingerprint": new, seen, edit, unsend, pin, reaction - any change changes the key
function messagesKey(msgs) {
    return msgs.map(m => [m.id, m.is_read, m.seen_count === undefined ? '' : m.seen_count, m.deleted_at ? 1 : 0, m.edited_at || '', m.pinned_at || '', m.saved ? 1 : 0,
        m.poll ? m.poll.counts.join(',') + (m.poll.closed ? 'c' : '') + m.poll.mine.join('') : '',
        (m.reactions || []).map(r => r.user_id + r.reaction).join(',')].join('/')).join('|');
}

// first time: the last 50. After that: only the new state of what is already loaded (from the oldest)
async function loadMessages(force) {
    if (!activeChat) return;
    const key0 = chatKey(activeChat);
    const first = currentMsgs.length === 0;
    const params = first ? { limit: PAGE_SIZE } : { from: currentMsgs[0].id };

    try {
        const data = await request(convoUrl(params));
        if (!activeChat || chatKey(activeChat) !== key0) return;    // user switched chat meanwhile
        if (!data.messages) return;                                 // error / I have left the group
        if (first) hasMoreOlder = !!data.has_more;

        const msgs = data.messages;
        const pinKey = JSON.stringify(data.pinned || []);
        const key = messagesKey(msgs) + '#' + pinKey;
        if (!force && key === lastMsgKey) return;                   // nothing new
        lastMsgKey = key;
        if (first && openUnreadCount > 0) {
            // "N unread messages" above the first of the last N messages from others
            const others = msgs.filter(m => m.sender_id !== currentUser.id && !m.is_system);
            const n = Math.min(openUnreadCount, others.length);
            const target = others[others.length - n];
            unreadDividerId = target ? target.id : null;
            unreadDividerCount = n;
            pendingDividerScroll = !!target;
            openUnreadCount = 0;
        }
        const prevLast = currentMsgs.length ? currentMsgs[currentMsgs.length - 1].id : 0;
        currentMsgs = msgs;
        pinnedList = data.pinned || [];
        renderPinnedBar();
        // if not at the bottom, count newly arrived messages (the Jump to latest number)
        if (!first && !force && !isNearBottom()) {
            newWhileAway += msgs.filter(m => m.id > prevLast && m.sender_id !== currentUser.id).length;
        }
        renderMessages(force ? 'bottom' : 'auto');
        updateJumpButton();
    } catch (err) { console.error(err); }
}

// the previous 50 when scrolling up
async function loadOlder() {
    if (!activeChat || loadingOlder || !hasMoreOlder || !currentMsgs.length) return false;
    loadingOlder = true;
    const key0 = chatKey(activeChat);
    const loader = $('messageContainer').querySelector('.older-loader');
    if (loader) loader.textContent = 'Loading older messages...';
    try {
        const data = await request(convoUrl({ before: currentMsgs[0].id, limit: PAGE_SIZE }));
        if (!activeChat || chatKey(activeChat) !== key0 || !data.messages) return false;
        hasMoreOlder = !!data.has_more;
        currentMsgs = data.messages.concat(currentMsgs);
        lastMsgKey = messagesKey(currentMsgs) + '#' + JSON.stringify(pinnedList);
        renderMessages('keep');                                     // stays on the message you were looking at
        return true;
    } catch (err) { console.error(err); return false; }
    finally { loadingOlder = false; }
}

// keep loading older messages until the message with this id is loaded (to jump for reply / pin / search)
async function ensureLoaded(id) {
    let tries = 0;
    while (activeChat && currentMsgs.length && id < currentMsgs[0].id && hasMoreOlder && tries < 60) {
        tries++;
        if (loadingOlder) { await new Promise(r => setTimeout(r, 150)); continue; }
        if (!(await loadOlder())) break;
    }
}

// mode: 'bottom' = go to the bottom, 'auto' = stay at the bottom if already there, 'keep' = stay in place even when older ones load above
function renderMessages(mode) {
    const box = $('messageContainer');
    const msgs = currentMsgs;
    const oldHeight = box.scrollHeight;
    const oldTop = box.scrollTop;
    const nearBottom = oldHeight - oldTop - box.clientHeight < 80;
    box.innerHTML = '';

    if (msgs.length === 0) {
        box.appendChild(el('div', 'no-msg', 'No messages yet. Say hi 👋'));
        return;
    }

    // at the very top: more older messages (scroll / button), otherwise the start
    if (hasMoreOlder) {
        const more = el('button', 'older-loader', '⬆ Load older messages');
        more.type = 'button';
        more.addEventListener('click', loadOlder);
        box.appendChild(more);
    } else {
        box.appendChild(el('div', 'convo-start', activeChat && activeChat.isGroup ? '👥 This is the beginning of the group' : '👋 This is the beginning of your conversation'));
    }

    let lastDay = '';
    let lastSender = null;
    const inGroup = !!(activeChat && activeChat.isGroup);
    msgs.forEach(msg => {
        if (msg.id === unreadDividerId) {
            const dv = el('div', 'unread-divider');
            dv.id = 'unreadDivider';
            dv.appendChild(el('span', '', unreadDividerCount + (unreadDividerCount === 1 ? ' unread message' : ' unread messages')));
            box.appendChild(dv);
        }
        const when = new Date(msg.created_at);
        const day = when.toDateString();
        if (day !== lastDay) {
            box.appendChild(el('div', 'day-chip', dayLabel(when)));
            lastDay = day;
            lastSender = null;
        }
        const isMe = msg.sender_id === currentUser.id;

        // group: "Rahim added Karim" - small text in the middle
        if (msg.is_system) {
            box.appendChild(el('div', 'sys-msg', (isMe ? 'You' : (msg.sender_name || 'Someone')) + ' ' + msg.message));
            lastSender = null;
            return;
        }
        // group: the name above other people's messages (once for consecutive messages from the same person)
        if (inGroup && !isMe && lastSender !== msg.sender_id) {
            const label = el('div', 'sender-label');
            label.appendChild(makeAvatar(msg.sender_name || '?', 'tiny', msg.sender_avatar));
            label.appendChild(el('span', '', msg.sender_name || 'Member'));
            label.addEventListener('click', () => openProfile(msg.sender_id));
            box.appendChild(label);
        }
        lastSender = msg.sender_id;
        const bubble = el('div', 'msg ' + (isMe ? 'me' : 'them') + (msg.deleted_at ? ' unsent' : ''));
        bubble.dataset.id = msg.id;
        if (msg.deleted_at) {
            bubble.appendChild(el('span', 'unsent-text', isMe ? '🚫 You unsent a message' : '🚫 This message was unsent'));
        } else {
            if (msg.is_forwarded) bubble.appendChild(el('div', 'fwd-label', '➡️ Forwarded'));
            if (msg.reply_to_id) bubble.appendChild(replyQuote(msg));
            if (msg.attachment_url) {
                bubble.classList.add('has-att', 'att-' + msg.attachment_type);
                bubble.appendChild(renderAttachment(msg));
            }
            if (msg.message) {
                const text = el('span', 'msg-text');
                text.dataset.raw = msg.message;                 // the real text, for search
                if (msg.poll) {
                    bubble.classList.add('has-poll');
                    bubble.appendChild(renderPoll(msg));
                } else {
                    appendMessageText(text, msg.message);
                    if (msg.mentions && msg.mentions.length) highlightMentions(text, msg);
                    if (!msg.attachment_url && isEmojiOnly(msg.message)) bubble.classList.add('emoji-only');
                    bubble.appendChild(text);
                }
                if ((msg.mentions || []).includes(currentUser.id)) bubble.classList.add('mentions-me');
            }
        }
        const edited = msg.edited_at && !msg.deleted_at ? 'edited · ' : '';
        const pinMark = (msg.expires_at ? '⏳ ' : '') + (msg.saved && !msg.deleted_at ? '⭐ ' : '') + (msg.pinned_at && !msg.deleted_at ? '📌 ' : '');
        const time = el('span', 'time', isNaN(when) ? '' : pinMark + edited + fmtTime(when));
        if (isMe && !inGroup) time.appendChild(el('i', 'tick' + (msg.is_read ? ' seen' : ''), msg.is_read ? ' ✓✓' : ' ✓'));
        // group: how many have seen it (👁 2)
        if (isMe && inGroup && !msg.deleted_at && msg.seen_count !== null && msg.seen_count !== undefined) {
            const all = msg.member_count && msg.seen_count >= msg.member_count;
            time.appendChild(el('i', 'tick group-seen' + (msg.seen_count ? ' seen' : ''), msg.seen_count ? ' 👁 ' + (all ? 'all' : msg.seen_count) : ' ✓'));
        }
        bubble.appendChild(time);
        // preview card if the text has a link (above the time)
        const link = !msg.deleted_at && !msg.attachment_url && firstLink(msg.message);
        if (link) { bubble.classList.add('has-link'); attachLinkPreview(bubble, link, msg.id); }
        if (!msg.deleted_at && msg.reactions && msg.reactions.length) {
            bubble.classList.add('has-react');
            bubble.appendChild(reactionPills(msg));
        }
        attachMsgMenu(bubble, msg);
        if (selectMode) {
            bubble.classList.add('selectable');
            if (selectedIds.has(msg.id)) bubble.classList.add('selected');
        }
        box.appendChild(bubble);
    });

    // on first open with unread messages, jump to the "N unread" marker
    if (mode === 'bottom' && pendingDividerScroll && $('unreadDivider')) {
        pendingDividerScroll = false;
        box.scrollTop = Math.max(0, $('unreadDivider').offsetTop - 60);
    }
    else if (mode === 'bottom' || (mode === 'auto' && nearBottom)) box.scrollTop = box.scrollHeight;
    else if (mode === 'keep') box.scrollTop = box.scrollHeight - oldHeight + oldTop;   // added above, so the message in view does not move
    else box.scrollTop = oldTop;
    if (searchQ) applySearch();                                     // keep the highlight even when new messages arrive
    // if there are not enough messages to fill the screen (no scrolling), load older ones
    if (hasMoreOlder && box.scrollHeight <= box.clientHeight + 10) setTimeout(loadOlder, 0);
}

async function sendMessage() {
    const input = $('messageInput');
    const message = input.value.trim();
    if (!message || !activeChat) return;

    try {
        // Edit mode: change the old message instead of sending a new one
        if (composeMode && composeMode.type === 'edit') {
            const msg = composeMode.msg;
            if (message !== msg.message) {
                const r = await postJSON('/api/messages/edit', { message_id: msg.id, message });
                if (!r.ok) { alert(r.message || 'Could not edit.'); return; }
            }
            cancelCompose();
            loadMessages(false);
            return;
        }

        const body = Object.assign({ message }, chatTarget());
        const mentionIds = collectMentions(message);
        if (mentionIds.length) body.mention_ids = mentionIds;
        if (composeMode && composeMode.type === 'reply') body.reply_to_id = composeMode.msg.id;

        const result = await postJSON('/api/messages/send', body);
        if (!result.ok) { alert(result.message || 'Message could not be sent.'); return; }
        input.value = '';
        autoGrowInput();
        clearTimeout(draftTimer);
        clearDraft(chatKey(activeChat));
        mentionPicks.clear();
        cancelCompose();
        sendTyping(false);
        loadMessages(true);
    } catch (err) { console.error(err); }
}

// ---------- realtime (Socket.IO) ----------
function connectSocket() {
    // io undefined = the socket.io script did not load -> fall back to old-style polling
    if (typeof io !== 'function') { console.warn('Socket.IO not loaded, using polling'); return; }

    socket = io(API || undefined, { auth: { token: currentUser.token } });
    if (typeof initCalls === 'function') initCalls();

    socket.on('connect', () => {
        socketUp = true;
        // whatever was missed while disconnected
        loadUnread(); loadPending(); loadFriends(); loadGroups();
        if (activeChat) loadMessages(true);
    });

    socket.on('disconnect', () => {
        socketUp = false;
        online = new Set();
        typingFrom = {};
        refreshPresenceUI();
    });

    socket.on('presence:list', (ids) => { online = new Set(ids); refreshPresenceUI(); });
    socket.on('presence', (d) => {
        if (d.online) online.add(d.user_id); else online.delete(d.user_id);
        if (!d.online) {
            clearTyping(d.user_id);
            const f = friends.find(x => x.id === d.user_id);
            if (f) f.last_seen_at = new Date().toISOString();          // "Last seen just now"
        }
        refreshPresenceUI();
    });

    socket.on('message:new', () => {
        loadUnread();                                   // unseen count + notification
        if (activeChat) loadMessages(false);            // show it in the open chat right away
    });

    // after unsend / delete: redraw the unseen count + the open chat
    socket.on('message:changed', (d) => {
        if (d && d.group_id) loadGroups(); else loadUnread();
        if (activeChat) loadMessages(false);
    });

    // new message in a group
    socket.on('group:message', (d) => {
        const open = activeChat && activeChat.isGroup && activeChat.id === d.group_id;
        if (open) {
            loadMessages(false);
            if (!document.hidden) markGroupRead(d.group_id);
        }
        loadGroups().then(() => {
            if (d.sender_id === currentUser.id || d.system || (open && !document.hidden)) return;
            const g = groups.find(x => x.id === d.group_id);
            const mentionedMe = (d.mentions || []).includes(currentUser.id);
            if (g && (mentionedMe || !g.muted)) notifyGroup(g, mentionedMe);
        });
    });

    socket.on('chat-settings:changed', loadChatSettings);
    socket.on('statuses:changed', loadStatuses);
    // this session was closed from another device (or the account was banned)
    socket.on('session:revoked', () => {
        localStorage.removeItem('user');
        alert('You were logged out from this device.');
        window.location.href = 'index.html';
    });
    socket.on('chat-timer:changed', (d) => {
        if (!activeChat) return;
        if ((d.type === 'g' && activeChat.isGroup && activeChat.id === d.id) || (d.type === 'u' && !activeChat.isGroup)) loadChatTimer();
    });
    socket.on('statuses:viewed', loadStatuses);
    // someone read a group message: update "Seen by"
    socket.on('group:read', (d) => {
        if (activeChat && activeChat.isGroup && activeChat.id === d.group_id) loadMessages(false);
    });

    // group name / members / settings changed
    socket.on('groups:changed', (d) => {
        loadGroups();
        if (activeChat && activeChat.isGroup && d && activeChat.id === d.group_id) {
            loadGroupInfo(d.group_id);
            loadMessages(false);
        }
    });

    socket.on('messages:read', (d) => {
        if (activeChat && !activeChat.isGroup && activeChat.id === d.reader_id) loadMessages(false);    // ✓ -> ✓✓
    });

    socket.on('typing', (d) => {
        if (d.group_id) { onGroupTyping(d); return; }
        if (d.typing) {
            clearTimeout(typingFrom[d.from]);
            typingFrom[d.from] = setTimeout(() => clearTyping(d.from), 4000);   // backup: stops by itself after 4 sec
        } else {
            clearTyping(d.from);
            return;
        }
        refreshTypingUI();
    });

    socket.on('requests:changed', loadPending);
    socket.on('friends:changed', () => { loadFriends(); loadPending(); if (socket) socket.emit('presence:request'); });
}

function clearTyping(friendId) {
    if (typingFrom[friendId] === undefined) return;
    clearTimeout(typingFrom[friendId]);
    delete typingFrom[friendId];
    refreshTypingUI();
}

// chat header: "typing..." > "Online" > email
function refreshChatHead() {
    if (!activeChat) return;
    const sub = $('chatSub');
    if (activeChat.isGroup) {
        const typers = groupTypingNames(activeChat.id);
        const count = groupInfo ? groupInfo.members.length : activeChat.member_count;
        sub.textContent = typers || ((chatTimerSec ? '⏳ ' + timerText(chatTimerSec) + ' · ' : '') + (count ? count + ' members' : 'Group'));
        sub.className = typers ? 'typing-now' : '';
        $('chatDot').hidden = true;
        return;
    }
    const typing = !!typingFrom[activeChat.id];
    const isOn = online.has(activeChat.id);
    const fresh = friends.find(f => f.id === activeChat.id) || activeChat;     // new last_seen
    const base = typing ? 'typing...' : (isOn ? 'Online' : (lastSeenText(fresh.last_seen_at) || (fresh.username ? '@' + fresh.username : fresh.email) || ''));
    sub.textContent = (!typing && chatTimerSec ? '⏳ ' + timerText(chatTimerSec) + ' · ' : '') + base;
    sub.className = typing ? 'typing-now' : (isOn ? 'online-now' : '');
    $('chatDot').hidden = !isOn;
}

function refreshTypingUI() {
    refreshChatHead();
    if (activeTab === 'chats' && redrawChats) redrawChats();
}

function refreshPresenceUI() {
    refreshChatHead();
    if (activeTab === 'chats' && redrawChats) redrawChats();
    else if (activeTab === 'friends') renderPane();
}

// my own typing: true at the start, false 2 sec after stopping
function sendTyping(on) {
    if (!socket || !socketUp || !activeChat) return;
    clearTimeout(myTypingTimer);
    if (on) myTypingTimer = setTimeout(() => sendTyping(false), 2000);
    else lastTypingSent = 0;
    socket.emit('typing', activeChat.isGroup ? { group_id: activeChat.id, typing: on } : { to: activeChat.id, typing: on });
}

function onTypingInput() {
    autoGrowInput();
    if (!$('messageInput').value.trim()) { sendTyping(false); return; }
    const now = Date.now();
    if (now - lastTypingSent > 1500) { lastTypingSent = now; sendTyping(true); }
    else {                                     // timer reset
        clearTimeout(myTypingTimer);
        myTypingTimer = setTimeout(() => sendTyping(false), 2000);
    }
}

// ---------- unseen count + notification ----------
async function loadUnread() {
    try {
        const data = await request(`/api/messages/unread/${currentUser.id}`);
        const list = data.unread || [];
        const chatOpenNow = (id) => activeChat && !activeChat.isGroup && activeChat.id === id && !document.hidden;
        const next = {};

        list.forEach(u => {
            if (chatOpenNow(u.sender_id)) {          // the person whose chat is open has seen it -> seen
                loadMessages(false);
                markRead(u.sender_id);
                lastNotified[u.sender_id] = Math.max(lastNotified[u.sender_id] || 0, u.last_id);
                return;
            }
            next[u.sender_id] = { count: u.count, last_id: u.last_id, last_message: u.last_message };

            const prev = lastNotified[u.sender_id] || 0;
            if (unreadReady && u.last_id > prev && !isChatMuted('u', u.sender_id)) notifyNew(u);
            lastNotified[u.sender_id] = Math.max(prev, u.last_id);
        });

        const changed = JSON.stringify(next) !== JSON.stringify(unread);
        unread = next;
        unreadReady = true;
        if (changed) {
            updateBadges();
            if (activeTab === 'chats' && redrawChats) redrawChats();
        }
    } catch (err) { console.error(err); }
}

function markRead(friendId) {
    if (unread[friendId]) {
        delete unread[friendId];
        updateBadges();
        if (activeTab === 'chats' && redrawChats) redrawChats();
    }
    postJSON('/api/messages/mark-read', { user_id: currentUser.id, friend_id: friendId }).catch(console.error);
}

function updateBadges() {
    // unread from muted / archived chats is not counted in the total
    const skip = (key) => { const x = chatSettings[key] || {}; return x.archived || x.muted; };
    const total = Object.entries(unread).reduce((n, [id, u]) => n + (skip('u' + id) ? 0 : u.count), 0) +
        groups.reduce((n, g) => n + (isActive({ isGroup: true, id: g.id }) || g.muted || skip('g' + g.id) ? 0 : (g.unread || 0)), 0);
    const badge = $('chatBadge');
    badge.textContent = total > 99 ? '99+' : total;
    badge.hidden = total === 0;
    document.title = (total > 0 ? '(' + total + ') ' : '') + 'Talkfav - Dashboard';
}

function notifyNew(u) {
    const friend = friends.find(f => f.id === u.sender_id);
    const name = friend ? friend.name : 'New message';
    const preview = (u.last_message || '').length > 70 ? u.last_message.slice(0, 70) + '…' : (u.last_message || '');
    const open = () => { window.focus(); if (friend) openChat(friend); };

    showToast(name, preview, open);
    beep();

    try {
        if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
            const n = new Notification(name, { body: preview });
            n.onclick = () => { open(); n.close(); };
        }
    } catch (e) {}
}

function showToast(title, text, onClick) {
    let box = $('toasts');
    if (!box) { box = el('div'); box.id = 'toasts'; document.body.appendChild(box); }
    const t = el('button', 'toast');
    t.type = 'button';
    t.appendChild(el('strong', '', title));
    t.appendChild(el('span', '', text));
    t.addEventListener('click', () => { t.remove(); if (onClick) onClick(); });
    box.appendChild(t);
    setTimeout(() => t.remove(), 6000);
    while (box.children.length > 3) box.firstChild.remove();
}

function beep() {
    if (prefs.sound === false) return;          // Settings > Notifications > Message sound off
    try {
        audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const now = audioCtx.currentTime;
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'sine'; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now); o.stop(now + 0.3);
    } catch (e) {}
}

// ---------- run (must stay at the very end of the file) ----------
if (!currentUser || !currentUser.token) {
    localStorage.removeItem('user');
    alert('Please login first!');
    window.location.href = 'index.html';
} else {
    init();
}