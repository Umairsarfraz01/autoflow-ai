// AutoFlow AI — Dashboard Logic

// Animate pipeline bars on load
document.addEventListener('DOMContentLoaded', () => {
  const bars = document.querySelectorAll('.pipeline-bar');
  bars.forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = target; }, 200);
  });

  startLiveClock();
  simulateLiveLog();
});

// Live log simulation — adds new entries every 15s
const logMessages = [
  { icon: 'ti-check', cls: 'success-icon', text: 'New lead captured and added to CRM pipeline' },
  { icon: 'ti-brain', cls: 'info-icon', text: 'AI summarized 8 new articles for newsletter' },
  { icon: 'ti-check', cls: 'success-icon', text: 'Scheduled 5 Instagram posts for next week' },
  { icon: 'ti-check', cls: 'success-icon', text: 'Automated reply sent to 23 support tickets' },
  { icon: 'ti-alert-triangle', cls: 'warn-icon', text: 'Rate limit hit on Twitter API — paused for 60s' },
  { icon: 'ti-check', cls: 'success-icon', text: 'Product description generated for 12 new SKUs' },
];

let logIndex = 0;

function simulateLiveLog() {
  setInterval(() => {
    const list = document.querySelector('.log-list');
    if (!list) return;

    const entry = logMessages[logIndex % logMessages.length];
    logIndex++;

    const item = document.createElement('div');
    item.className = 'log-item';
    item.style.opacity = '0';
    item.style.transition = 'opacity 0.4s ease';
    item.innerHTML = `
      <i class="ti ${entry.icon} log-icon ${entry.cls}"></i>
      <div class="log-text">${entry.text}</div>
      <div class="log-time">just now</div>
    `;

    list.prepend(item);
    setTimeout(() => { item.style.opacity = '1'; }, 50);

    // Keep max 8 entries
    const items = list.querySelectorAll('.log-item');
    if (items.length > 8) items[items.length - 1].remove();
  }, 15000);
}

// Update log times every minute
function startLiveClock() {
  setInterval(() => {
    const times = document.querySelectorAll('.log-time');
    times.forEach(t => {
      const txt = t.textContent;
      if (txt === 'just now') t.textContent = '1m ago';
    });
  }, 60000);
}
