/* ============================================================
   內部登入頁 · 驗證邏輯
   ============================================================ */

// 正確的帳號與密碼（玩家從網站各處線索拼湊得知）
const VALID_USERNAME = 'DR_CHEN_47';
const VALID_PASSWORD = 'Genesis_2074';

let loginAttempts = 0;

document.addEventListener('DOMContentLoaded', function() {
    const loginBtn = document.getElementById('loginBtn');
    if (!loginBtn) return;

    loginBtn.addEventListener('click', function() {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        const errorEl = document.getElementById('loginError');

        if (!username || !password) {
            errorEl.textContent = '⚠️ 請輸入帳號與密碼。';
            return;
        }

        if (username === VALID_USERNAME && password === VALID_PASSWORD) {
            // ✅ 登入成功
            errorEl.textContent = '';
            document.getElementById('loginForm').style.display = 'none';
            document.getElementById('loginSuccess').style.display = 'block';
            document.getElementById('displayUser').textContent = username;

            // 記錄登入狀態
            localStorage.setItem('pgreb_logged_in', 'true');
            localStorage.setItem('pgreb_user', username);

            console.log('%c✅ 登入成功。研究員 ' + username, 'color:#00ffaa; font-size:14px;');
            console.log('%c🟡 你準備好面對真相了嗎？', 'font-size:13px; color:#c8a84e;');

        } else {
            // ❌ 登入失敗
            loginAttempts++;
            errorEl.textContent = '❌ 帳號或密碼錯誤。存取已記錄。';

            if (loginAttempts >= 3) {
                errorEl.textContent = '❌ 第三次錯誤。提示：研究項目頁面的檔案名稱。';
                console.log('%c🔍 提示: DR_CHEN_47_GENESIS_v2.pdf', 'font-size:12px; color:#c8a84e;');
            }
        }
    });

    // Enter 鍵登入
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const loginBtn = document.getElementById('loginBtn');
            if (loginBtn) loginBtn.click();
        }
    });

    // 控制台提示
    console.log('%c🔐 內部系統登入', 'font-size:16px; color:#00cc88;');
    console.log('%c🟡 帳號與密碼藏在這個網站的某個角落。', 'font-size:12px; color:#c8a84e;');
});

// ===== 前往陳博士記錄 =====
function goToRecord() {
    window.location.href = 'hidden/experiment-record.html';
}