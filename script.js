// 榮太整合印刷有限公司 網站互動邏輯

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation toggle
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Service card & chip buttons pre-fill the quote form
  const serviceSelect = document.getElementById("serviceType");
  const quoteSection = document.getElementById("quote");

  document.querySelectorAll("[data-select-service]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.getAttribute("data-select-service");
      if (serviceSelect && chosen) {
        serviceSelect.value = chosen;
      }
      if (quoteSection) {
        quoteSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const nameInput = document.getElementById("customerName");
      if (nameInput) {
        setTimeout(() => nameInput.focus(), 450);
      }
    });
  });

  // 3. Quick Quote Builder
  const quoteForm = document.getElementById("quoteForm");
  const quoteResult = document.getElementById("quoteResult");
  const quoteSummaryText = document.getElementById("quoteSummaryText");
  const copyQuoteBtn = document.getElementById("copyQuoteBtn");
  const copyAndOpenLineBtn = document.getElementById("copyAndOpenLineBtn");

  if (quoteForm && quoteResult && quoteSummaryText) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("customerName").value.trim();
      const phone = document.getElementById("customerPhone").value.trim();
      const service = document.getElementById("serviceType").value;
      const spec = document.getElementById("specSize").value.trim() || "待討論建議";
      const qty = document.getElementById("quantity").value.trim() || "待確認";
      const note = document.getElementById("deadline").value.trim() || "無特別備註";

      const summary = [
        "【榮太整合印刷 線上詢價明細】",
        `聯絡人：${name}`,
        `聯絡電話：${phone}`,
        `需求項目：${service}`,
        `尺寸規格：${spec}`,
        `預計數量：${qty}`,
        `備註與交期：${note}`,
      ].join("\n");

      quoteSummaryText.textContent = summary;
      quoteResult.hidden = false;
      quoteResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  if (copyQuoteBtn && quoteSummaryText) {
    copyQuoteBtn.addEventListener("click", async () => {
      const text = quoteSummaryText.textContent;
      try {
        await navigator.clipboard.writeText(text);
        const original = copyQuoteBtn.textContent;
        copyQuoteBtn.textContent = "已複製 ✓";
        setTimeout(() => {
          copyQuoteBtn.textContent = original;
        }, 2000);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(quoteSummaryText);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copyQuoteBtn.textContent = "請按 Ctrl/Cmd + C 複製";
      }
    });
  }

  if (copyAndOpenLineBtn && quoteSummaryText) {
    copyAndOpenLineBtn.addEventListener("click", () => {
      const text = quoteSummaryText.textContent;
      if (text && navigator.clipboard) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
    });
  }
});
