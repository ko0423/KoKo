/* =========================================================
   專案互動體驗：愛分享系統 / 勇者大戰史萊姆 / 排七
   純前端，可直接部署於 GitHub Pages
   ========================================================= */
(function () {
    'use strict';

    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const $ = (sel, root) => (root || document).querySelector(sel);

    /* ---------------- 彈出視窗控制 ---------------- */
    const overlay = document.getElementById('demoModal');
    const titleEl = document.getElementById('demoModalTitle');
    const TITLES = {
        housing: '愛分享系統｜SMART ROC 互動模擬',
        rpg: '勇者大戰史萊姆｜線上戰鬥體驗',
        sevens: '排七撲克牌遊戲｜線上對戰'
    };
    const INIT = { housing: initHousing, rpg: initRpg, sevens: initSevens };
    const ready = {};

    function openDemo(name) {
        overlay.querySelectorAll('.demo-panel').forEach(p => { p.hidden = p.dataset.panel !== name; });
        titleEl.textContent = TITLES[name];
        overlay.classList.add('open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (!ready[name]) { ready[name] = true; INIT[name]($('.demo-panel[data-panel="' + name + '"]', overlay)); }
        $('.demo-body', overlay).scrollTop = 0;
    }
    function closeDemo() {
        overlay.classList.remove('open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
    document.querySelectorAll('[data-demo]').forEach(b => b.addEventListener('click', () => openDemo(b.dataset.demo)));
    $('.demo-close', overlay).addEventListener('click', closeDemo);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeDemo(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && overlay.classList.contains('open')) closeDemo(); });

    /* =========================================================
       1. 愛分享系統 — SMART ROC 適配度模擬
       ========================================================= */
    function initHousing(root) {
        const CRITERIA = [
            { key: 'price', icon: '💰', label: '租金預算考量', short: '租金' },
            { key: 'trans', icon: '🚶', label: '步行至校時間', short: '交通' },
            { key: 'safe', icon: '👮', label: '安全性評估', short: '安全' },
            { key: 'equip', icon: '🛠️', label: '設備新舊程度', short: '設備' },
            { key: 'life', icon: '🍱', label: '紓壓生活指數', short: '生活' },
            { key: 'sun', icon: '☀️', label: '採光曬衣效率', short: '採光' },
            { key: 'buy', icon: '📦', label: '網購友善度', short: '網購' },
            { key: 'ping', icon: '📶', label: '網路穩定品質', short: '網路' }
        ];
        // 房源資料沿用原系統 search.php
        const HOUSES = [
            { id: 1, name: '聯合栗寶', price: 4500, trans: 9, safe: 7, equip: 6, life: 8, sun: 6, buy: 7, ping: 7, location: '聯合栗寶 苗栗', facilities: ['7-ELEVEN 約 2 分鐘', '早餐店約 3 分鐘', '公車站約 4 分鐘', '學校步行約 5 分鐘'] },
            { id: 2, name: '聯合天地', price: 5200, trans: 10, safe: 7, equip: 7, life: 9, sun: 6, buy: 6, ping: 8, location: '聯合天地 苗栗', facilities: ['宵夜街步行約 2 分鐘', '全家便利商店約 1 分鐘', '公車站約 3 分鐘', '飲料店約 2 分鐘'] },
            { id: 3, name: '台糖苗栗學苑', price: 4200, trans: 7, safe: 10, equip: 6, life: 5, sun: 8, buy: 10, ping: 7, location: '台糖苗栗學苑 苗栗', facilities: ['警衛室代收包裹', '便利商店約 4 分鐘', '公車站約 3 分鐘', '學校約 7 分鐘'] },
            { id: 4, name: '陽光比佛利', price: 8000, trans: 4, safe: 9, equip: 10, life: 6, sun: 10, buy: 9, ping: 9, location: '陽光比佛利 苗栗', facilities: ['停車方便', '便利商店約 3 分鐘', '餐廳約 4 分鐘', '超市約 5 分鐘'] },
            { id: 5, name: '松園', price: 6500, trans: 4, safe: 8, equip: 9, life: 5, sun: 10, buy: 8, ping: 8, location: '松園 苗栗', facilities: ['便利商店約 2 分鐘', '早餐店約 3 分鐘', '公車站約 4 分鐘', '超市約 5 分鐘'] }
        ];
        // 模擬評價資料（對應 reviews 資料表：評分 / 心得 / 續租意願）
        const REVIEWS = {
            1: [{ user: '資管系 學長', rating: 4, renew: '願意', text: '離校區真的很近，每天可以多睡10分鐘。雖然設備普通但採光還不錯！' },
                { user: '電機系 同學', rating: 4, renew: '考慮中', text: '房東回訊息很快，但隔音普通，期中考週要戴耳塞。' }],
            2: [{ user: '資管系 學姊', rating: 4, renew: '願意', text: '生活機能超棒，下樓就是宵夜街。缺點是晚上偶爾會有摩托車聲。' },
                { user: '建築系 同學', rating: 3, renew: '不願意', text: '吃東西很方便，但淺眠的人要考慮一下，週末晚上比較吵。' }],
            3: [{ user: '化工系 學長', rating: 5, renew: '願意', text: '安全性最高！有警衛幫忙收包裹超方便。雖然離美食街有一小段路但很平靜。' },
                { user: '經管系 學姊', rating: 4, renew: '願意', text: '有門禁跟監視器，爸媽最放心。網購包裹再多都不怕。' }],
            4: [{ user: '電子系 學長', rating: 5, renew: '願意', text: '預算夠的話這間真的是首選，設備全都是變頻冷氣。除了貴沒有其他缺點。' },
                { user: '資工系 同學', rating: 4, renew: '考慮中', text: '房間新又大、網路很穩，打遊戲不卡。就是每個月荷包會痛。' }],
            5: [{ user: '土木系 學姊', rating: 5, renew: '願意', text: '陽台超級大，曬衣服很快乾。房東人很好，有問題都會立刻處理。' },
                { user: '材料系 同學', rating: 4, renew: '願意', text: '採光超好，冬天棉被很好曬。走到學校要十幾分鐘，建議騎車。' }]
        };
        const PRESETS = {
            '省錢優先': { price: 10, trans: 6, safe: 5, equip: 3, life: 5, sun: 4, buy: 4, ping: 5 },
            '安全優先': { price: 5, trans: 6, safe: 10, equip: 5, life: 3, sun: 4, buy: 8, ping: 5 },
            '生活機能': { price: 6, trans: 9, safe: 4, equip: 4, life: 10, sun: 3, buy: 5, ping: 7 },
            '舒適品質': { price: 2, trans: 3, safe: 7, equip: 10, life: 4, sun: 9, buy: 5, ping: 8 }
        };

        const prefs = {}; CRITERIA.forEach(c => { prefs[c.key] = 5; });
        let selectedId = null, ranked = [], weights = {}, showMap = false;

        const maxP = Math.max(...HOUSES.map(h => h.price));
        const minP = Math.min(...HOUSES.map(h => h.price));
        const attrs = h => ({ ...h, price: minP === maxP ? 10 : (maxP - h.price) / (maxP - minP) * 10 }); // 租金歸一化：越便宜分數越高

        // ROC（Rank Order Centroid）權重：Wi = (1/n) · Σ_{j=i..n} 1/j；同分指標平均分配
        function rocWeights() {
            const n = CRITERIA.length, roc = [];
            for (let i = 1; i <= n; i++) { let s = 0; for (let j = i; j <= n; j++) s += 1 / j; roc.push(s / n); }
            const sorted = CRITERIA.map(c => ({ key: c.key, val: prefs[c.key] })).sort((a, b) => b.val - a.val);
            const w = {};
            for (let i = 0; i < n;) {
                let j = i; while (j + 1 < n && sorted[j + 1].val === sorted[i].val) j++;
                let avg = 0; for (let k = i; k <= j; k++) avg += roc[k]; avg /= (j - i + 1);
                for (let k = i; k <= j; k++) w[sorted[k].key] = avg;
                i = j + 1;
            }
            return w;
        }

        root.innerHTML = `
            <div class="hs-tabs">
                <button class="hs-tab active" data-view="tenant">🎓 租客視角</button>
                <button class="hs-tab" data-view="landlord">🏠 房東視角</button>
            </div>
            <div class="hs-view" data-view="tenant">
                <div class="hs-grid">
                    <section class="d-box">
                        <h4>① 設定你的偏好（1–10）</h4>
                        <p class="d-hint">系統依評分高低排序（Rank Order），再轉換為 ROC 權重；同分的指標平均分配權重。</p>
                        <div class="hs-sliders">${CRITERIA.map(c => `
                            <div class="hs-slider">
                                <label for="hs_${c.key}"><span>${c.icon} ${c.label}</span><b id="hsv_${c.key}">5</b></label>
                                <input type="range" id="hs_${c.key}" data-key="${c.key}" min="1" max="10" value="5">
                                <div class="hs-w"><span class="bar"><i id="hsb_${c.key}"></i></span><em id="hsw_${c.key}"></em></div>
                            </div>`).join('')}
                        </div>
                        <div class="hs-presets">快速套用：${Object.keys(PRESETS).map(p => `<button class="d-btn" data-preset="${p}">${p}</button>`).join('')}<button class="d-btn" data-preset="reset">↺ 重置</button></div>
                        <div class="hs-formula">ROC 公式：W<sub>i</sub> = (1/n) · Σ<sub>j=i..n</sub> (1/j)，n = 8，權重總和 = 100%</div>
                    </section>
                    <section class="d-box">
                        <h4>② 房源適配度排名</h4>
                        <p class="d-hint">適配度 = Σ（房源指標分數 × ROC 權重）。點選房源查看雷達圖與評價。</p>
                        <div class="hs-rank" id="hsRank"></div>
                    </section>
                </div>
                <section class="d-box hs-detail">
                    <div class="hs-radar">
                        <div id="hsRadar"></div>
                        <div class="hs-legend"><span><i style="background:#7c3aed"></i>房源指標</span><span><i style="background:#f59e0b"></i>你的偏好權重</span></div>
                    </div>
                    <div class="hs-info" id="hsInfo"></div>
                </section>
            </div>
            <div class="hs-view" data-view="landlord" hidden><div id="hsLandlord"></div></div>
            <p class="demo-note">此為 GitHub Pages 純前端模擬版：資料為示範用，新增的評價與操作只保存在目前頁面。</p>`;

        // 分頁切換
        root.querySelectorAll('.hs-tab').forEach(t => t.addEventListener('click', () => {
            root.querySelectorAll('.hs-tab').forEach(x => x.classList.toggle('active', x === t));
            root.querySelectorAll('.hs-view').forEach(v => { v.hidden = v.dataset.view !== t.dataset.view; });
            if (t.dataset.view === 'landlord') renderLandlord();
        }));

        // 滑桿 / 快速套用
        root.querySelectorAll('.hs-slider input').forEach(inp => inp.addEventListener('input', () => {
            prefs[inp.dataset.key] = +inp.value; analyze();
        }));
        root.querySelectorAll('[data-preset]').forEach(b => b.addEventListener('click', () => {
            const p = PRESETS[b.dataset.preset];
            CRITERIA.forEach(c => { prefs[c.key] = p ? p[c.key] : 5; $('#hs_' + c.key, root).value = prefs[c.key]; });
            analyze();
        }));

        function analyze() {
            weights = rocWeights();
            CRITERIA.forEach(c => {
                $('#hsv_' + c.key, root).textContent = prefs[c.key];
                $('#hsw_' + c.key, root).textContent = 'ROC ' + (weights[c.key] * 100).toFixed(1) + '%';
                $('#hsb_' + c.key, root).style.width = (weights[c.key] / 0.34 * 100) + '%';
            });
            ranked = HOUSES.map(h => {
                const a = attrs(h);
                const score = CRITERIA.reduce((s, c) => s + a[c.key] * weights[c.key], 0);
                return { house: h, score };
            }).sort((x, y) => y.score - x.score);
            renderRank();
            renderRadar();
            updateFit();
        }

        function renderRank() {
            const cur = selectedId || ranked[0].house.id;
            $('#hsRank', root).innerHTML = ranked.map((r, i) => `
                <button class="hs-rank-item ${i === 0 ? 'best' : ''} ${r.house.id === cur ? 'sel' : ''}" data-id="${r.house.id}">
                    <span class="hs-rank-no">${i + 1}</span>
                    <div class="hs-rank-main">
                        <div class="hs-rank-top"><b>${r.house.name}${i === 0 ? ' <span class="d-badge purple">最佳推薦</span>' : ''}</b><span>NT$ ${r.house.price.toLocaleString()} / 月</span></div>
                        <div class="hs-bar"><i style="width:${r.score * 10}%"></i></div>
                    </div>
                    <span class="hs-rank-pct">${(r.score * 10).toFixed(1)}%</span>
                </button>`).join('');
            root.querySelectorAll('.hs-rank-item').forEach(b => b.addEventListener('click', () => {
                selectedId = +b.dataset.id; showMap = false;
                renderRank(); renderRadar(); renderInfo();
            }));
        }

        function currentHouse() { return HOUSES.find(h => h.id === (selectedId || ranked[0].house.id)); }

        function renderRadar() {
            const h = attrs(currentHouse());
            const N = CRITERIA.length, cx = 160, cy = 150, R = 100;
            const maxW = Math.max(...CRITERIA.map(c => weights[c.key]));
            const pt = (i, v) => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [cx + Math.cos(a) * R * v / 10, cy + Math.sin(a) * R * v / 10]; };
            const poly = vals => vals.map((v, i) => pt(i, v).map(n => n.toFixed(1)).join(',')).join(' ');
            let svg = `<svg viewBox="0 0 320 300" role="img" aria-label="${h.name} 雷達圖">`;
            [2, 4, 6, 8, 10].forEach(r => { svg += `<polygon points="${poly(Array(N).fill(r))}" fill="${r === 10 ? '#faf7ff' : 'none'}" stroke="#e9e2f8" stroke-width="1"/>`; });
            CRITERIA.forEach((c, i) => {
                const [x, y] = pt(i, 10), [lx, ly] = pt(i, 12.6);
                const anchor = Math.abs(lx - cx) < 5 ? 'middle' : lx > cx ? 'start' : 'end';
                svg += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#e9e2f8"/>`;
                svg += `<text x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="${anchor}" font-size="12" fill="#555">${c.short}</text>`;
            });
            svg += `<polygon points="${poly(CRITERIA.map(c => weights[c.key] / maxW * 10))}" fill="rgba(245,158,11,0.10)" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="4 3"/>`;
            svg += `<polygon points="${poly(CRITERIA.map(c => h[c.key]))}" fill="rgba(124,58,237,0.22)" stroke="#7c3aed" stroke-width="2"/>`;
            CRITERIA.forEach((c, i) => { const [x, y] = pt(i, h[c.key]); svg += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#7c3aed"/>`; });
            $('#hsRadar', root).innerHTML = svg + '</svg>';
        }

        function updateFit() {
            const el = $('#hsFit', root); if (!el) return;
            const id = currentHouse().id;
            const idx = ranked.findIndex(r => r.house.id === id);
            el.innerHTML = `目前適配度 <b>${(ranked[idx].score * 10).toFixed(1)}%</b>　·　排名第 ${idx + 1} / ${ranked.length}`;
        }

        const stars = n => '★'.repeat(n) + '☆'.repeat(5 - n);
        const renewBadge = r => `<span class="d-badge ${r === '願意' ? 'ok' : r === '考慮中' ? 'mid' : 'no'}">${r === '願意' ? '願意續租' : r === '考慮中' ? '考慮續租' : '不續租'}</span>`;
        const avgRating = list => list.length ? list.reduce((s, r) => s + r.rating, 0) / list.length : 0;

        function renderInfo(newIndex) {
            const h = currentHouse(), list = REVIEWS[h.id];
            const mapSrc = 'https://maps.google.com/maps?q=' + encodeURIComponent(h.location) + '&z=16&output=embed';
            $('#hsInfo', root).innerHTML = `
                <h4>${h.name} <span class="hs-price">NT$ ${h.price.toLocaleString()} / 月</span></h4>
                <div class="hs-fit" id="hsFit"></div>
                <div class="hs-chips">${h.facilities.map(f => `<span>${f}</span>`).join('')}</div>
                <button class="d-btn" id="hsMapBtn">📍 ${showMap ? '收起地圖' : '查看地圖與周邊'}</button>
                ${showMap ? `<div class="hs-map" style="margin-top:10px"><iframe src="${mapSrc}" loading="lazy" title="${h.name} 地圖"></iframe></div>` : ''}
                <div class="hs-sub">學長姐評價 <small>平均 ${avgRating(list).toFixed(1)} ★ · ${list.length} 則</small></div>
                <div class="hs-reviews">${list.map((r, i) => `
                    <div class="hs-review ${i === newIndex ? 'new' : ''}">
                        <div class="hs-review-top"><span><span class="hs-stars">${stars(r.rating)}</span>　${esc(r.user)}</span>${renewBadge(r.renew)}</div>
                        ${esc(r.text)}
                    </div>`).join('')}
                </div>
                <form class="hs-form" id="hsForm">
                    <div class="hs-form-row"><b style="color:#7c3aed">✍️ 撰寫評價</b>
                        <select name="rating">${[5, 4, 3, 2, 1].map(n => `<option value="${n}">${stars(n)}</option>`).join('')}</select>
                        續租意願：
                        <label><input type="radio" name="renew" value="願意" checked>願意</label>
                        <label><input type="radio" name="renew" value="考慮中">考慮中</label>
                        <label><input type="radio" name="renew" value="不願意">不願意</label>
                    </div>
                    <textarea name="text" maxlength="200" placeholder="分享你的居住心得…" required></textarea>
                    <div class="hs-form-row" style="justify-content:space-between"><small style="color:#999">原系統以 Prepared Statement 寫入、fetch API 非同步讀取</small><button class="d-btn solid" type="submit">送出評價</button></div>
                </form>`;
            updateFit();
            $('#hsMapBtn', root).addEventListener('click', () => { showMap = !showMap; renderInfo(); });
            $('#hsForm', root).addEventListener('submit', e => {
                e.preventDefault();
                const f = e.target, text = f.text.value.trim();
                if (!text) return;
                list.unshift({ user: '訪客（你）', rating: +f.rating.value, renew: f.renew.value, text });
                renderInfo(0);
            });
        }

        /* ---- 房東視角 ---- */
        const payments = [
            { tenant: '王同學', house: '聯合天地', amount: 5200, method: '銀行轉帳', proof: '帳號末五碼 30521 · 12/01 匯款', status: 'pending' },
            { tenant: '陳同學', house: '松園', amount: 6500, method: 'ATM 轉帳', proof: '帳號末五碼 88412 · 12/02 匯款', status: 'pending' },
            { tenant: '林同學', house: '聯合栗寶', amount: 4500, method: '超商代收', proof: '代收編號 K7Q2-0915 · 12/03 繳費', status: 'pending' }
        ];
        const applications = [
            { name: '張同學', dept: '資管系 二年級', house: '台糖苗栗學苑', move: '2027/02/01', status: 'pending' },
            { name: '黃同學', dept: '電機系 一年級', house: '陽光比佛利', move: '2027/02/15', status: 'pending' }
        ];
        const openProof = {};

        function renderLandlord() {
            const all = Object.values(REVIEWS).flat();
            const renewRate = all.filter(r => r.renew === '願意').length / all.length * 100;
            const pending = payments.filter(p => p.status === 'pending').length;
            const income = payments.filter(p => p.status === 'done').reduce((s, p) => s + p.amount, 0);
            const statusBadge = s => s === 'done' ? '<span class="d-badge ok">已入帳</span>' : s === 'approved' ? '<span class="d-badge ok">已核准</span>' : s === 'rejected' ? '<span class="d-badge no">已婉拒</span>' : '<span class="d-badge mid">待處理</span>';
            $('#hsLandlord', root).innerHTML = `
                <div class="ll-kpis">
                    <div class="ll-kpi"><span>管理房源</span><b>${HOUSES.length} 間</b></div>
                    <div class="ll-kpi"><span>平均評分</span><b>${avgRating(all).toFixed(1)} ★</b></div>
                    <div class="ll-kpi"><span>續租意願</span><b>${renewRate.toFixed(0)}%</b></div>
                    <div class="ll-kpi"><span>待確認款項</span><b>${pending} 筆</b></div>
                </div>
                <div class="ll-grid">
                    <section class="d-box">
                        <h4>💳 待確認租金</h4>
                        <p class="d-hint">租客上傳匯款證明後，房東核對並確認收款。本月已入帳：NT$ ${income.toLocaleString()}</p>
                        <div class="d-table-wrap"><table class="d-table">
                            <tr><th>租客</th><th>房源</th><th class="num">金額</th><th>支付方式</th><th>匯款證明</th><th>狀態</th><th></th></tr>
                            ${payments.map((p, i) => `<tr>
                                <td>${p.tenant}</td><td>${p.house}</td><td class="num">NT$ ${p.amount.toLocaleString()}</td><td>${p.method}</td>
                                <td><button class="ll-proof" data-act="proof" data-i="${i}">${openProof[i] ? '收起' : '查看'}</button>${openProof[i] ? `<div style="font-size:12px;color:#666;margin-top:3px">${p.proof}</div>` : ''}</td>
                                <td>${statusBadge(p.status)}</td>
                                <td><div class="ll-actions">${p.status === 'pending' ? `<button class="d-btn solid" data-act="pay" data-i="${i}">確認收款</button>` : ''}</div></td>
                            </tr>`).join('')}
                        </table></div>
                    </section>
                    <section class="d-box">
                        <h4>📝 租屋申請</h4>
                        <p class="d-hint">核准後即可進入電子合約簽署流程。</p>
                        <div class="d-table-wrap"><table class="d-table">
                            <tr><th>申請人</th><th>系級</th><th>申請房源</th><th>預計入住</th><th>狀態</th><th></th></tr>
                            ${applications.map((a, i) => `<tr>
                                <td>${a.name}</td><td>${a.dept}</td><td>${a.house}</td><td>${a.move}</td><td>${statusBadge(a.status)}</td>
                                <td><div class="ll-actions">${a.status === 'pending' ? `<button class="d-btn solid" data-act="approve" data-i="${i}">核准</button><button class="d-btn" data-act="reject" data-i="${i}">婉拒</button>` : ''}</div></td>
                            </tr>`).join('')}
                        </table></div>
                    </section>
                    <section class="d-box">
                        <h4>⭐ 房源口碑總覽</h4>
                        <p class="d-hint">彙整租客評價與續租意願，作為改善房源的依據（租客新增的評價會即時反映）。</p>
                        <div class="d-table-wrap"><table class="d-table">
                            <tr><th>房源</th><th class="num">月租</th><th class="num">評價數</th><th>平均評分</th><th>續租意願</th></tr>
                            ${HOUSES.map(h => { const l = REVIEWS[h.id], rr = l.filter(r => r.renew === '願意').length / l.length * 100; return `<tr>
                                <td><b>${h.name}</b></td><td class="num">NT$ ${h.price.toLocaleString()}</td><td class="num">${l.length}</td>
                                <td><span class="hs-stars">${stars(Math.round(avgRating(l)))}</span> ${avgRating(l).toFixed(1)}</td>
                                <td><div style="display:flex;align-items:center;gap:8px"><div class="hs-bar" style="width:90px"><i style="width:${rr}%"></i></div>${rr.toFixed(0)}%</div></td>
                            </tr>`; }).join('')}
                        </table></div>
                    </section>
                </div>`;
        }
        $('#hsLandlord', root).addEventListener('click', e => {
            const b = e.target.closest('[data-act]'); if (!b) return;
            const i = +b.dataset.i;
            if (b.dataset.act === 'proof') openProof[i] = !openProof[i];
            if (b.dataset.act === 'pay') payments[i].status = 'done';
            if (b.dataset.act === 'approve') applications[i].status = 'approved';
            if (b.dataset.act === 'reject') applications[i].status = 'rejected';
            renderLandlord();
        });

        analyze();
        renderInfo();
    }

    /* =========================================================
       2. 勇者大戰史萊姆 — 以 JS 類別重現 C++ 物件導向架構
       ========================================================= */
    class Weapon { constructor(name, bonus) { this.name = name; this.bonus = bonus; } }

    class Character {                                   // 基底類別
        constructor(name, hp, atk) { this.name = name; this.maxHp = hp; this.hp = hp; this.atk = atk; }
        get alive() { return this.hp > 0; }
        damage() { return this.atk; }                   // 由子類別覆寫（多型）
        attack(target, multiplier = 1) {
            const dmg = Math.round(this.damage() * multiplier);
            target.hp = Math.max(0, target.hp - dmg);
            return dmg;
        }
        heal(amount) {                                  // 多載：heal(n) 補固定量 / heal() 補滿
            const before = this.hp;
            this.hp = amount === undefined ? this.maxHp : Math.min(this.maxHp, this.hp + amount);
            return this.hp - before;
        }
    }
    class Hero extends Character {                      // 繼承
        constructor() {
            super('勇者', 100, 12);
            this.weapon = new Weapon('鐵劍', 5);        // 組合
            this.maxMp = 60; this.mp = 60; this.potions = 3; this.elixirs = 1;
        }
        damage() { return this.atk + this.weapon.bonus; }
    }
    class Slime extends Character {
        constructor() { super('史萊姆', 150, 14); }
        damage() { return this.atk + Math.floor(Math.random() * 9) - 4; }   // 隨機浮動 10~18
    }

    function initRpg(root) {
        root.innerHTML = `
            <div class="rpg-window">
                <div class="rpg-titlebar"><span>🗔 Form1 — 勇者大戰史萊姆</span><span class="rpg-winbtns">─ ☐ ✕</span></div>
                <div class="rpg-stage">
                    <div class="rpg-fighter" id="rpgHero">
                        <div class="rpg-name">勇者 <small>⚔️ 鐵劍 +5</small></div>
                        <div class="rpg-meter"><div class="rpg-meter-label"><span>HP</span><span id="rpgHeroHpT"></span></div><div class="rpg-meter-bar"><i class="hp" id="rpgHeroHp"></i></div></div>
                        <div class="rpg-meter"><div class="rpg-meter-label"><span>MP</span><span id="rpgHeroMpT"></span></div><div class="rpg-meter-bar"><i class="mp" id="rpgHeroMp"></i></div></div>
                        <div class="rpg-sprite"><span class="rpg-hero">🦸</span></div>
                    </div>
                    <div class="rpg-vs">VS</div>
                    <div class="rpg-fighter" id="rpgSlime">
                        <div class="rpg-name">史萊姆 <small>Lv.5</small></div>
                        <div class="rpg-meter"><div class="rpg-meter-label"><span>HP</span><span id="rpgSlimeHpT"></span></div><div class="rpg-meter-bar"><i class="hp" id="rpgSlimeHp"></i></div></div>
                        <div class="rpg-meter" style="visibility:hidden"><div class="rpg-meter-bar"></div></div>
                        <div class="rpg-sprite"><div class="rpg-slime"></div></div>
                    </div>
                </div>
                <div class="rpg-controls">
                    <button class="rpg-btn" data-act="attack">⚔️ 普通攻擊<small>傷害 17</small></button>
                    <button class="rpg-btn" data-act="magic">✨ 魔法攻擊<small>雙倍傷害 · 20 MP</small></button>
                    <button class="rpg-btn" data-act="potion">🧪 喝藥水<small id="rpgPotion"></small></button>
                    <button class="rpg-btn" data-act="elixir">💖 大補丸<small id="rpgElixir"></small></button>
                </div>
                <div class="rpg-footer">
                    <div class="rpg-log" id="rpgLog"></div>
                    <div class="rpg-side">
                        <div class="rpg-status" id="rpgStatus"></div>
                        <button class="rpg-btn" data-act="restart">↻ 重新開始</button>
                    </div>
                </div>
            </div>`;

        let hero, slime, busy, over, battleId = 0;
        const heroEl = $('#rpgHero', root), slimeEl = $('#rpgSlime', root), logEl = $('#rpgLog', root), statusEl = $('#rpgStatus', root);

        function log(msg, code) {
            const d = document.createElement('div');
            d.innerHTML = msg + (code ? `<code>${code}</code>` : '');
            logEl.prepend(d);
        }
        function anim(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); setTimeout(() => el.classList.remove(cls), 450); }
        function float(el, text, cls) {
            const f = document.createElement('div'); f.className = 'rpg-float ' + cls; f.textContent = text;
            el.appendChild(f); setTimeout(() => f.remove(), 1000);
        }
        function setStatus(t, cls) { statusEl.textContent = t; statusEl.className = 'rpg-status' + (cls ? ' ' + cls : ''); }

        function render() {
            const bar = (id, v, m) => { const el = $('#' + id, root); el.style.width = (v / m * 100) + '%'; if (el.classList.contains('hp')) el.classList.toggle('low', v / m <= 0.3); };
            bar('rpgHeroHp', hero.hp, hero.maxHp); bar('rpgHeroMp', hero.mp, hero.maxMp); bar('rpgSlimeHp', slime.hp, slime.maxHp);
            $('#rpgHeroHpT', root).textContent = hero.hp + ' / ' + hero.maxHp;
            $('#rpgHeroMpT', root).textContent = hero.mp + ' / ' + hero.maxMp;
            $('#rpgSlimeHpT', root).textContent = slime.hp + ' / ' + slime.maxHp;
            $('#rpgPotion', root).textContent = '+30 HP · 剩 ' + hero.potions;
            $('#rpgElixir', root).textContent = '補滿 HP · 剩 ' + hero.elixirs;
            const can = { attack: true, magic: hero.mp >= 20, potion: hero.potions > 0 && hero.hp < hero.maxHp, elixir: hero.elixirs > 0 && hero.hp < hero.maxHp };
            root.querySelectorAll('.rpg-controls .rpg-btn').forEach(b => { b.disabled = busy || over || !can[b.dataset.act]; });
            heroEl.classList.toggle('dead', !hero.alive);
            slimeEl.classList.toggle('dead', !slime.alive);
        }

        function start() {
            battleId++;
            hero = new Hero(); slime = new Slime(); busy = false; over = false;
            logEl.innerHTML = '';
            log('⚔️ 野生的史萊姆出現了！', 'new Slime()');
            setStatus('輪到勇者行動');
            render();
        }

        function act(type) {
            if (busy || over) return;
            if (type === 'attack') {
                anim(heroEl, 'lunge-r'); const d = hero.attack(slime);
                anim(slimeEl, 'hit'); float(slimeEl, '-' + d, 'dmg');
                log(`勇者揮動鐵劍，造成 <b>${d}</b> 點傷害`, 'hero.attack(slime)');
            } else if (type === 'magic') {
                hero.mp -= 20; anim(heroEl, 'lunge-r'); const d = hero.attack(slime, 2);
                anim(slimeEl, 'hit'); float(slimeEl, '-' + d, 'magic');
                log(`✨ 勇者施放魔法，造成 <b>${d}</b> 點雙倍傷害（MP -20）`, 'hero.attack(slime, 2)');
            } else if (type === 'potion') {
                hero.potions--; const h = hero.heal(30); float(heroEl, '+' + h, 'heal');
                log(`🧪 勇者喝下藥水，回復 <b>${h}</b> HP`, 'hero.heal(30)');
            } else if (type === 'elixir') {
                hero.elixirs--; const h = hero.heal(); float(heroEl, '+' + h, 'heal');
                log(`💖 勇者吃下大補丸，HP 全滿（+${h}）`, 'hero.heal()');
            }
            if (!slime.alive) { over = true; render(); log('🎉 史萊姆被打倒了！勇者獲勝！'); setStatus('🎉 勝利！', 'win'); return; }
            busy = true; render(); setStatus('史萊姆準備反擊…');
            const id = battleId;
            setTimeout(() => {                                    // 對應原作 VCL Timer：1 秒後敵方回合
                if (id !== battleId) return;
                anim(slimeEl, 'lunge-l'); const d = slime.attack(hero);
                anim(heroEl, 'hit'); float(heroEl, '-' + d, 'dmg');
                log(`🟢 史萊姆撞擊勇者，造成 <b>${d}</b> 點傷害`, 'slime.attack(hero)');
                busy = false;
                if (!hero.alive) { over = true; log('💀 勇者倒下了……按「重新開始」再挑戰一次！'); setStatus('💀 戰敗', 'lose'); }
                else setStatus('輪到勇者行動');
                render();
            }, 1000);
        }

        root.querySelectorAll('.rpg-btn').forEach(b => b.addEventListener('click', () => b.dataset.act === 'restart' ? start() : act(b.dataset.act)));
        start();
    }

    /* =========================================================
       3. 排七撲克牌遊戲 — 你 vs 三位電腦
       ========================================================= */
    function initSevens(root) {
        const SUITS = ['♠', '♥', '♦', '♣'];
        const RANKS = ['', 'A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
        const NAMES = ['你', '電腦 A', '電腦 B', '電腦 C'];
        const isRed = s => s === 1 || s === 2;
        const label = c => SUITS[c.s] + RANKS[c.r];

        let hands, table, penalty, covered, turn, started, over, gameId = 0, fresh = null;

        // 氣泡排序整理手牌（依花色、點數）
        function bubbleSort(arr) {
            const a = arr.slice();
            for (let i = 0; i < a.length - 1; i++)
                for (let j = 0; j < a.length - 1 - i; j++)
                    if (a[j].s * 13 + a[j].r > a[j + 1].s * 13 + a[j + 1].r) { const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
            return a;
        }
        // 規則檢查：第一手必須是 ♠7；各花色從 7 開始，只能接在兩端
        function canPlay(c) {
            if (!started) return c.s === 0 && c.r === 7;
            const t = table[c.s];
            if (t.lo === null) return c.r === 7;
            return c.r === t.lo - 1 || c.r === t.hi + 1;
        }

        root.innerHTML = `
            <div class="sv-felt">
                <div class="sv-opps" id="svOpps"></div>
                <div class="sv-table" id="svTable"></div>
                <div class="sv-status" id="svStatus"></div>
                <div class="sv-me" id="svMe">
                    <div class="sv-me-head"><span>🧑 你的手牌</span><span id="svMePen"></span></div>
                    <div class="sv-hand" id="svHand"></div>
                </div>
                <div id="svResult"></div>
            </div>
            <div class="sv-bottom">
                <div class="sv-log" id="svLog"></div>
                <div class="sv-rules">
                    <b>遊戲規則</b><br>
                    ・持有 ♠7 的玩家先出<br>
                    ・各花色以 7 為中心往兩側接龍<br>
                    ・可出牌時必須出牌（黃框）<br>
                    ・無牌可接需蓋一張牌，點數計入罰分（A=1、J=11、Q=12、K=13）<br>
                    ・牌出完時罰分最低者獲勝
                    <div style="margin-top:8px"><button class="d-btn solid" id="svRestart">↻ 重新發牌</button></div>
                </div>
            </div>`;

        const logEl = $('#svLog', root);
        function log(msg) { const d = document.createElement('div'); d.innerHTML = msg; logEl.prepend(d); }
        const cardHtml = c => `<span class="${isRed(c.s) ? 'red-t' : ''}" style="color:${isRed(c.s) ? '#dc2626' : '#222'};font-weight:bold">${label(c)}</span>`;

        function deal() {
            gameId++;
            const deck = [];
            for (let s = 0; s < 4; s++) for (let r = 1; r <= 13; r++) deck.push({ s, r });
            for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }  // 亂數洗牌
            hands = [[], [], [], []];
            deck.forEach((c, i) => hands[i % 4].push(c));                                                                                  // 輪流發牌
            hands = hands.map(bubbleSort);
            table = [0, 1, 2, 3].map(() => ({ lo: null, hi: null }));
            penalty = [0, 0, 0, 0]; covered = [0, 0, 0, 0];
            started = false; over = false; fresh = null;
            turn = hands.findIndex(h => h.some(c => c.s === 0 && c.r === 7));
            logEl.innerHTML = '';
            $('#svResult', root).innerHTML = '';
            log(`🃏 洗牌發牌完成，<b>${NAMES[turn]}</b> 持有 ♠7，由${turn === 0 ? '你' : '他'}先出。`);
            next();
        }

        function render(status, warn) {
            $('#svOpps', root).innerHTML = [1, 2, 3].map(p => `
                <div class="sv-opp ${turn === p && !over ? 'turn' : ''}">
                    <div class="sv-back"></div>
                    <div class="sv-opp-info"><b>${NAMES[p]}</b><br>手牌 ${hands[p].length} 張<br><small>已蓋 ${covered[p]} 張</small></div>
                </div>`).join('');
            $('#svTable', root).innerHTML = SUITS.map((sym, s) => {
                const t = table[s];
                let row = `<div class="sv-row"><div class="sv-suit" style="color:${isRed(s) ? '#fca5a5' : '#fff'}">${sym}</div>`;
                for (let r = 1; r <= 13; r++) {
                    const on = t.lo !== null && r >= t.lo && r <= t.hi;
                    const isFresh = fresh && fresh.s === s && fresh.r === r;
                    row += `<div class="sv-slot ${r === 7 ? 'seven' : ''} ${on ? 'on' : ''} ${on && isRed(s) ? 'red' : ''} ${isFresh ? 'fresh' : ''}">${RANKS[r]}</div>`;
                }
                return row + '</div>';
            }).join('');
            const myTurn = turn === 0 && !over;
            const playable = myTurn ? hands[0].filter(canPlay) : [];
            const discardMode = myTurn && playable.length === 0;
            $('#svMe', root).classList.toggle('turn', myTurn);
            $('#svMePen', root).textContent = `已蓋 ${covered[0]} 張 · 罰分 ${penalty[0]}`;
            $('#svHand', root).innerHTML = hands[0].map((c, i) => {
                const cls = !myTurn ? 'dim' : discardMode ? 'discard' : canPlay(c) ? 'playable' : 'dim';
                return `<button class="sv-card ${isRed(c.s) ? 'red' : ''} ${cls}" data-i="${i}" ${myTurn && (discardMode || canPlay(c)) ? '' : 'tabindex="-1"'}><span class="r">${RANKS[c.r]}</span><span class="s">${SUITS[c.s]}</span></button>`;
            }).join('') || '<span style="color:#d1fae5;font-size:13px">手牌已出完</span>';
            const st = $('#svStatus', root);
            st.textContent = status || ''; st.classList.toggle('warn', !!warn);
        }

        function next() {
            if (hands.every(h => h.length === 0)) return finish();
            if (hands[turn].length === 0) { turn = (turn + 1) % 4; return next(); }
            if (turn === 0) {
                const playable = hands[0].filter(canPlay);
                if (!started) render('輪到你了：請先打出 ♠7');
                else if (playable.length) render('輪到你了：點選黃框的牌出牌');
                else render('沒有可以接的牌，請選一張牌蓋掉（點數計入罰分）', true);
            } else {
                render(NAMES[turn] + ' 思考中…');
                const id = gameId;
                setTimeout(() => { if (id === gameId) aiMove(); }, 750);
            }
        }

        function playCard(p, i) {
            const c = hands[p].splice(i, 1)[0];
            const t = table[c.s];
            if (t.lo === null) { t.lo = t.hi = 7; } else if (c.r < t.lo) t.lo = c.r; else t.hi = c.r;
            started = true; fresh = c;
            log(`${p === 0 ? '<b>你</b>' : NAMES[p]} 出了 ${cardHtml(c)}`);
        }
        function coverCard(p, i) {
            const c = hands[p].splice(i, 1)[0];
            penalty[p] += c.r; covered[p]++; fresh = null;
            log(p === 0 ? `<b>你</b> 蓋掉 ${cardHtml(c)}（罰分 +${c.r}）` : `${NAMES[p]} 無牌可接，蓋了一張牌`);
        }

        // 電腦策略：能出就出；否則蓋掉點數最小的牌
        function aiMove() {
            const h = hands[turn];
            const idx = h.findIndex(canPlay);
            if (idx >= 0) playCard(turn, idx);
            else {
                let low = 0; h.forEach((c, i) => { if (c.r < h[low].r) low = i; });
                coverCard(turn, low);
            }
            turn = (turn + 1) % 4;
            next();
        }

        $('#svHand', root).addEventListener('click', e => {
            const b = e.target.closest('.sv-card'); if (!b || turn !== 0 || over) return;
            const i = +b.dataset.i, c = hands[0][i];
            const anyPlayable = hands[0].some(canPlay);
            if (anyPlayable) { if (!canPlay(c)) return; playCard(0, i); }
            else coverCard(0, i);
            turn = 1;
            next();
        });

        function finish() {
            over = true; fresh = null;
            const order = [0, 1, 2, 3].sort((a, b) => penalty[a] - penalty[b]);
            const best = penalty[order[0]];
            const myPlace = order.filter(p => penalty[p] < penalty[0]).length + 1;
            render('🏁 遊戲結束！');
            $('#svResult', root).innerHTML = `
                <div class="sv-result">
                    <h4>${penalty[0] === best ? '🎉 恭喜你獲勝！' : `你是第 ${myPlace} 名，再接再厲！`}</h4>
                    <table>${order.map((p, i) => `<tr class="${p === 0 ? 'me' : ''}"><td>${penalty[p] === best ? '🏆' : '#' + (i + 1)}</td><td>${NAMES[p]}</td><td>蓋 ${covered[p]} 張</td><td>罰分 ${penalty[p]}</td></tr>`).join('')}</table>
                    <button class="d-btn solid" id="svAgain">再玩一局</button>
                </div>`;
            $('#svAgain', root).addEventListener('click', deal);
            log('🏁 所有玩家牌已出完，罰分最低者獲勝。');
        }

        $('#svRestart', root).addEventListener('click', deal);
        deal();
    }
})();
