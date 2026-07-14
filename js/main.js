/* ============================================================
   植物基因調控工程局 · 主程式
   ============================================================ */

// ===== 1. 鍵盤彩蛋：輸入 PRIMORIS =====
let keyBuffer = '';

document.addEventListener('keydown', function(e) {
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;

    keyBuffer += e.key.toUpperCase();
    if (keyBuffer.length > 8) keyBuffer = keyBuffer.slice(-8);

    if (keyBuffer === 'PRIMORIS') {
        alert('🔍 404 - 頁面不存在。\n\n但你似乎找到了某個不該存在的路徑。');
        console.log('%c🌿 你發現了一個隱藏路徑: /hidden/', 'font-size:14px; color:#00bb88;');
        console.log('%c🟡 但有些路徑，走進去就回不來了。', 'font-size:13px; color:#c8a84e;');
        keyBuffer = '';
    }
});

// ===== 2. 頁尾「內部系統 v0.9.1」點擊5次觸發 =====
let versionClicks = 0;
let versionTimer = null;

document.addEventListener('DOMContentLoaded', function() {
    const versionEl = document.querySelector('.footer .version');
    if (versionEl) {
        versionEl.addEventListener('click', function() {
            versionClicks++;
            clearTimeout(versionTimer);

            if (versionClicks >= 5) {
                alert('🔐 你似乎想進入內部系統。\n\n請前往「內部入口」並使用研究員帳號登入。');
                console.log('%c🔐 內部系統入口已觸發', 'font-size:13px; color:#00cc88;');
                versionClicks = 0;
            } else {
                versionTimer = setTimeout(function() {
                    versionClicks = 0;
                }, 3000);
            }
        });
    }

    // ===== 3. 「內部入口」點擊效果 =====
    const internalEntry = document.querySelector('.internal-entry');
    if (internalEntry) {
        internalEntry.addEventListener('click', function(e) {
            e.preventDefault();
            if (localStorage.getItem('pgreb_logged_in')) {
                window.location.href = 'login.html';
            } else {
                if (confirm('⛔ 權限不足。是否前往登入頁面？')) {
                    window.location.href = 'login.html';
                }
            }
        });
    }
});

// ===== 4. 控制台提示 =====
console.log('%c🌱 植物基因調控工程局 · v0.9.1', 'font-size:16px; color:#00bb88;');
console.log('%c這個網站看起來很正常。', 'font-size:12px; color:#5a7a6a;');
console.log('%c🟡 但你看得夠深嗎？', 'font-size:13px;color: #c8a84e;');