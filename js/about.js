/* ============================================================
   關於我們頁面 · 展開卡片邏輯
   ============================================================ */

document.addEventListener('DOMContentLoaded', function() {

    // ===== 1. 主按鈕：展開/收起所有子卡片 =====
    const mainTrigger = document.getElementById('mainTrigger');
    const content = document.getElementById('accordionContent');

    if (mainTrigger && content) {
        mainTrigger.addEventListener('click', function() {
            this.classList.toggle('active');
            content.classList.toggle('open');

            // 如果收起來，順便把所有子卡片也收起來
            if (!content.classList.contains('open')) {
                document.querySelectorAll('.sub-card-detail.open').forEach(function(detail) {
                    detail.classList.remove('open');
                });
                document.querySelectorAll('.sub-card-trigger.active').forEach(function(btn) {
                    btn.classList.remove('active');
                });
            }
        });
    }

    // ===== 2. 子卡片按鈕：展開/收起個別詳細內容 =====
    const subTriggers = document.querySelectorAll('.sub-card-trigger');

    subTriggers.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const targetId = this.getAttribute('data-target');
            const detail = document.getElementById(targetId);

            if (!detail) return;

            this.classList.toggle('active');
            detail.classList.toggle('open');

            // 如果主內容還沒展開，自動展開
            const content = document.getElementById('accordionContent');
            if (!content.classList.contains('open')) {
                content.classList.add('open');
                const mainTrigger = document.getElementById('mainTrigger');
                if (mainTrigger) mainTrigger.classList.add('active');
            }
        });
    });

    // ===== 3. 控制台提示 =====
    console.log('%c📂 關於工程局', 'font-size:16px; color:#00bb88;');
    console.log('%c🟡 展開的，不只是卡片。還有藏在裡面的東西。', 'font-size:12px; color:#c8a84e;');

});