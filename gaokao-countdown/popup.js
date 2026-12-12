/* ======== 可修改的配置 ======== */
const CONFIG = {
  examName: '高考',
  // 固定目标日期(注意:月份从 0 开始,5 表示 6 月)
  // 例:new Date(2027, 5, 7, 9, 0, 0)
  // 设为 null 则自动推算“下一个 6 月 7 日 09:00”
  targetDate: null,
  // 备考起点:目标日往前推多少天(用于算进度条)
  progressStartDays: 365,
};
/* ============================= */

const $ = (id) => document.getElementById(id);

function resolveTarget() {
  if (CONFIG.targetDate) return CONFIG.targetDate;
  const now = new Date();
  const y = now.getFullYear();
  let t = new Date(y, 5, 7, 9, 0, 0); // 6 月 7 日 09:00
  if (now.getTime() >= t.getTime()) t = new Date(y + 1, 5, 7, 9, 0, 0);
  return t;
}

const target = resolveTarget();
const startAt = target.getTime() - CONFIG.progressStartDays * 86400000;
const total = target.getTime() - startAt;

const pad2 = (n) => String(n).padStart(2, '0');

$('label').textContent = `距离 ${target.getFullYear()} 年${CONFIG.examName}还有`;
$('targetText').textContent =
  `${target.getFullYear()}-${pad2(target.getMonth() + 1)}-${pad2(target.getDate())} 09:00`;

/* 励志语轮播 */
const TIPS = [
  '乾坤未定,你我皆是黑马。',
  '现在的每一分努力,都是未来的底气。',
  '你只管努力,剩下的交给时间。',
  '日拱一卒,功不唐捐。',
  '熬过这段日子,你会感谢现在的自己。',
  '把目标写在纸上,把行动落在今天。',
  '坚持到无能为力,拼搏到感动自己。',
];
let tipIndex = 0;
function rollTip() {
  $('tip').style.opacity = 0;
  setTimeout(() => {
    $('tip').textContent = TIPS[tipIndex % TIPS.length];
    $('tip').style.opacity = 1;
    tipIndex++;
  }, 400);
}
rollTip();
setInterval(rollTip, 6000);

let finished = false;

function render() {
  const now = Date.now();
  let diff = target.getTime() - now;

  if (diff <= 0) {
    $('days').textContent = '0';
    $('hours').textContent = '00';
    $('minutes').textContent = '00';
    $('seconds').textContent = '00';
    $('barInner').style.width = '100%';
    $('pct').textContent = '备考进度 100%';
    if (!finished) {
      finished = true;
      $('label').textContent = `${target.getFullYear()} 年${CONFIG.examName}已开始`;
      $('tip').style.opacity = 1;
      $('tip').textContent = '高考加油!愿你旗开得胜,金榜题名!🎉';
    }
    return;
  }

  const d = Math.floor(diff / 86400000);
  diff -= d * 86400000;
  const h = Math.floor(diff / 3600000);
  diff -= h * 3600000;
  const m = Math.floor(diff / 60000);
  diff -= m * 60000;
  const s = Math.floor(diff / 1000);

  $('days').textContent = d;
  $('hours').textContent = pad2(h);
  $('minutes').textContent = pad2(m);
  $('seconds').textContent = pad2(s);

  const pct = Math.min(100, Math.max(0, ((now - startAt) / total) * 100));
  $('barInner').style.width = pct.toFixed(2) + '%';
  $('pct').textContent = `备考进度 ${pct.toFixed(1)}%`;
}

render();
setInterval(render, 250);
const fullpageBtn = document.getElementById('fullpageBtn');
if (fullpageBtn) {
  fullpageBtn.addEventListener('click', () => {
    chrome.tabs.create({ url: chrome.runtime.getURL('fullpage.html') });
    window.close();
  });
}