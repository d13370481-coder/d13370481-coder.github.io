document.getElementById("year").textContent =
  new Date().getFullYear();

const copyBtn = document.getElementById("copy-btn");

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    copyBtn.textContent = "已複製！";
  } catch {
    copyBtn.textContent = "請從網址列複製";
  }

  setTimeout(() => {
    copyBtn.textContent = "複製網站網址";
  }, 2000);
});
