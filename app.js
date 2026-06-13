// 王者荣耀代练工作室小程序逻辑

// 页面切换
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
    window.scrollTo(0, 0);
}

// 显示提示
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2000);
}

// 复制到剪贴板
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('已复制: ' + text);
        });
    } else {
        const input = document.createElement('input');
        input.value = text;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        showToast('已复制: ' + text);
    }
}

// 服务详情数据
const serviceDetails = {
    rank: {
        title: '排位上星服务',
        icon: '⭐',
        description: '专业打手帮您快速上星，从青铜到荣耀王者，全段位覆盖。',
        features: [
            '纯手工操作，绝不使用外挂',
            '可指定英雄和位置',
            '支持双系统（iOS/Android）',
            '上星失败全额退款'
        ],
        prices: [
            { label: '青铜-黄金', price: '¥8/星' },
            { label: '黄金-铂金', price: '¥10/星' },
            { label: '铂金-钻石', price: '¥12/星' },
            { label: '钻石-星耀', price: '¥15/星' },
            { label: '星耀-王者', price: '¥18/星' },
            { label: '王者1-10星', price: '¥22/星' },
            { label: '王者10-25星', price: '¥25/星' },
            { label: '王者25星以上', price: '¥30/星' }
        ]
    },
    peak: {
        title: '巅峰赛上分服务',
        icon: '🏆',
        description: '巅峰赛专业冲分，提升您的巅峰排名，冲击更高分数。',
        features: [
            '巅峰赛专业打手',
            '可指定英雄冲分',
            '分数不到全额退款',
            '保护客户隐私'
        ],
        prices: [
            { label: '1200-1400分', price: '¥10/分' },
            { label: '1400-1600分', price: '¥13/分' },
            { label: '1600-1800分', price: '¥16/分' },
            { label: '1800-2000分', price: '¥20/分' },
            { label: '2000-2200分', price: '¥25/分' },
            { label: '2200分以上', price: '¥35/分' }
        ]
    },
    power: {
        title: '英雄战力服务',
        icon: '⚔️',
        description: '指定英雄战力提升，帮您冲击更高战力值。',
        features: [
            '指定英雄战力提升',
            '可打到目标战力',
            '战力不到全额退款',
            '支持所有英雄'
        ],
        prices: [
            { label: '0-3000战力', price: '¥50' },
            { label: '3000-5000战力', price: '¥100' },
            { label: '5000-7000战力', price: '¥180' },
            { label: '7000-9000战力', price: '¥280' },
            { label: '9000-10000战力', price: '¥400' },
            { label: '10000战力以上', price: '¥500+' }
        ]
    },
    badge: {
        title: '英雄包标服务',
        icon: '🎯',
        description: '包拿铜标、银标、金标，拿不到标全额退款。',
        features: [
            '包拿指定标级',
            '拿不到全额退款',
            '可指定英雄',
            '支持所有区服'
        ],
        prices: [
            { label: '铜标（县级）', price: '¥80起' },
            { label: '银标（市级）', price: '¥150起' },
            { label: '金标（省级）', price: '¥300起' },
            { label: '小国标的', price: '¥800起' },
            { label: '大国标', price: '¥2000起' }
        ]
    }
};

// 渲染服务详情
function renderServiceDetail(serviceType) {
    const detail = serviceDetails[serviceType];
    if (!detail) return;

    const content = document.getElementById('service-content');
    document.getElementById('service-title').textContent = detail.title;

    let pricesHtml = detail.prices.map(p => 
        `<li><span>${p.label}</span><span class="detail-price">${p.price}</span></li>`
    ).join('');

    let featuresHtml = detail.features.map(f => 
        `<p>✓ ${f}</p>`
    ).join('');

    content.innerHTML = `
        <div class="detail-card">
            <div style="font-size: 48px; text-align: center; margin-bottom: 16px;">${detail.icon}</div>
            <h3>服务介绍</h3>
            <p>${detail.description}</p>
        </div>
        <div class="detail-card">
            <h3>服务特色</h3>
            ${featuresHtml}
        </div>
        <div class="detail-card">
            <h3>价格明细</h3>
            <ul>${pricesHtml}</ul>
        </div>
        <button class="order-btn" onclick="showPage('order-page')" style="margin-top: 8px;">立即下单</button>
    `;
}

// 事件监听
document.addEventListener('DOMContentLoaded', function() {
    // 服务卡片点击
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', function() {
            const serviceType = this.dataset.service;
            renderServiceDetail(serviceType);
            showPage('service-page');
        });
    });

    // 复制按钮
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const text = this.dataset.clipboard;
            copyToClipboard(text);
        });
    });

    // 服务类型选择
    const serviceTypeSelect = document.getElementById('service-type');
    if (serviceTypeSelect) {
        serviceTypeSelect.addEventListener('change', function() {
            const rankFields = document.getElementById('rank-fields');
            const peakFields = document.getElementById('peak-fields');
            const heroFields = document.getElementById('hero-fields');

            rankFields.style.display = 'none';
            peakFields.style.display = 'none';
            heroFields.style.display = 'none';

            if (this.value === 'rank') {
                rankFields.style.display = 'block';
            } else if (this.value === 'peak') {
                peakFields.style.display = 'block';
            } else if (this.value === 'power' || this.value === 'badge') {
                heroFields.style.display = 'block';
            }
        });
    }

    // 表单提交
    const orderForm = document.getElementById('order-form');
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                serviceType: document.getElementById('service-type').value,
                server: document.getElementById('server').value,
                phone: document.getElementById('contact-phone').value,
                wechat: document.getElementById('contact-wechat').value,
                remarks: document.getElementById('remarks').value
            };

            // 根据服务类型收集额外信息
            if (formData.serviceType === 'rank') {
                formData.currentRank = document.getElementById('current-rank').value;
                formData.targetRank = document.getElementById('target-rank').value;
            } else if (formData.serviceType === 'peak') {
                formData.currentScore = document.getElementById('current-score').value;
                formData.targetScore = document.getElementById('target-score').value;
            } else if (formData.serviceType === 'power' || formData.serviceType === 'badge') {
                formData.heroName = document.getElementById('hero-name').value;
                formData.heroTarget = document.getElementById('hero-target').value;
            }

            // 模拟提交
            console.log('订单数据:', formData);
            showToast('订单提交中...');
            
            setTimeout(() => {
                showPage('success-page');
            }, 1000);
        });
    }
});

// 防止页面滚动反弹（iOS）
document.addEventListener('touchmove', function(e) {
    if (e.target.closest('.page')) {
        return;
    }
}, { passive: false });
