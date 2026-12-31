// 自動顯示今年年份
document.getElementById('year').textContent =
  new Date().getFullYear();

// 複製個人網站網址
const copyBtn = document.getElementById('copy-btn');

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    copyBtn.textContent = '已複製，貼到 LINE 看看';
  } catch {
    copyBtn.textContent = '複製失敗，請從網址列複製';
  }

  setTimeout(() => {
    copyBtn.textContent = '複製這個網址';
  }, 2000);
});
