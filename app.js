(() => {
  "use strict";

  const jobs = window.JOBS || [];

  // 状態
  const state = {
    q: "",
    location: "",
    employment: "",
    category: "",
    tag: "",
    minSalary: 0,
    sort: "new",
  };

  // DOM
  const $ = (id) => document.getElementById(id);
  const jobListEl = $("job-list");
  const resultCountEl = $("result-count");
  const emptyStateEl = $("empty-state");
  const filterCategoriesEl = $("filter-categories");
  const filterTagsEl = $("filter-tags");
  const minSalaryEl = $("min-salary");
  const minSalaryOut = $("min-salary-out");
  const sortEl = $("sort");
  const heroForm = $("hero-search");
  const resetBtn = $("reset-filters");
  const modal = $("job-modal");
  const modalBody = $("modal-body");

  // 初期化: 統計
  $("stat-total").textContent = jobs.length;
  $("stat-companies").textContent = new Set(jobs.map((j) => j.company)).size;
  $("year").textContent = new Date().getFullYear();

  // フィルタチップ(職種 / 働き方)
  const categories = [...new Set(jobs.map((j) => j.category))];
  const tagSet = new Set();
  jobs.forEach((j) => j.tags.forEach((t) => tagSet.add(t)));
  const tags = [...tagSet];

  const renderChips = (el, items, key) => {
    el.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip";
      btn.textContent = item;
      btn.dataset.value = item;
      btn.addEventListener("click", () => {
        state[key] = state[key] === item ? "" : item;
        updateChipsActive();
        render();
      });
      li.appendChild(btn);
      el.appendChild(li);
    });
  };

  renderChips(filterCategoriesEl, categories, "category");
  renderChips(filterTagsEl, tags, "tag");

  const updateChipsActive = () => {
    filterCategoriesEl.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.value === state.category);
    });
    filterTagsEl.querySelectorAll(".chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.value === state.tag);
    });
  };

  // 給与スライダー
  minSalaryEl.addEventListener("input", (e) => {
    state.minSalary = Number(e.target.value);
    minSalaryOut.textContent = `${state.minSalary}万円〜`;
    render();
  });

  // 並び替え
  sortEl.addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });

  // 検索フォーム
  heroForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.q = $("q").value.trim().toLowerCase();
    state.location = $("location").value;
    state.employment = $("employment").value;
    render();
    document.getElementById("jobs").scrollIntoView({ behavior: "smooth" });
  });

  // リセット
  resetBtn.addEventListener("click", () => {
    state.q = "";
    state.location = "";
    state.employment = "";
    state.category = "";
    state.tag = "";
    state.minSalary = 0;
    state.sort = "new";
    heroForm.reset();
    minSalaryEl.value = 0;
    minSalaryOut.textContent = "0万円〜";
    sortEl.value = "new";
    updateChipsActive();
    render();
  });

  // フィルタ + ソート
  const filterJobs = () => {
    const filtered = jobs.filter((j) => {
      if (state.q) {
        const blob = [j.title, j.company, j.summary, ...j.tags, j.category].join(" ").toLowerCase();
        if (!blob.includes(state.q)) return false;
      }
      if (state.location) {
        if (state.location === "リモート") {
          if (!j.isRemote && j.location !== "リモート") return false;
        } else if (j.location !== state.location) {
          return false;
        }
      }
      if (state.employment && j.employment !== state.employment) return false;
      if (state.category && j.category !== state.category) return false;
      if (state.tag && !j.tags.includes(state.tag)) return false;
      if (state.minSalary > 0 && j.salaryMax > 0 && j.salaryMax < state.minSalary) return false;
      return true;
    });

    switch (state.sort) {
      case "salary-desc":
        filtered.sort((a, b) => (b.salaryMax || 0) - (a.salaryMax || 0));
        break;
      case "salary-asc":
        filtered.sort((a, b) => (a.salaryMin || 9999) - (b.salaryMin || 9999));
        break;
      default:
        filtered.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
    }
    return filtered;
  };

  const salaryText = (j) => {
    if (j.hourlyRate) return j.hourlyRate;
    if (!j.salaryMin && !j.salaryMax) return "応相談";
    return `${j.salaryMin}〜${j.salaryMax}万円`;
  };

  const formatPosted = (iso) => {
    const d = new Date(iso);
    const diff = Math.floor((Date.now() - d.getTime()) / 86400000);
    if (diff <= 0) return "今日";
    if (diff < 7) return `${diff}日前`;
    if (diff < 30) return `${Math.floor(diff / 7)}週間前`;
    return d.toLocaleDateString("ja-JP");
  };

  // 求人カード描画
  const render = () => {
    const list = filterJobs();
    resultCountEl.textContent = list.length;
    jobListEl.innerHTML = "";

    if (list.length === 0) {
      emptyStateEl.hidden = false;
      return;
    }
    emptyStateEl.hidden = true;

    list.forEach((j) => {
      const li = document.createElement("li");
      li.className = "job-card";
      li.setAttribute("role", "button");
      li.setAttribute("tabindex", "0");
      li.innerHTML = `
        <div class="company-logo" style="background:${j.color}">${escapeHtml(j.companyShort)}</div>
        <div class="job-body">
          <h3>${escapeHtml(j.title)}</h3>
          <p class="job-company">${escapeHtml(j.company)}</p>
          <div class="job-meta">
            <span class="meta-item">📍 ${escapeHtml(j.location)}</span>
            <span class="meta-item">💼 ${escapeHtml(j.employment)}</span>
            <span class="meta-item">🕒 ${formatPosted(j.postedAt)}</span>
          </div>
          <div class="job-tags">
            ${j.isNew ? '<span class="tag new">NEW</span>' : ""}
            ${j.isRemote ? '<span class="tag remote">リモート可</span>' : ""}
            ${j.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
        <div class="salary">
          <div class="salary-amount">${escapeHtml(salaryText(j))}</div>
          <div class="salary-label">想定給与</div>
        </div>
      `;
      li.addEventListener("click", () => openModal(j));
      li.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(j);
        }
      });
      jobListEl.appendChild(li);
    });
  };

  // 詳細モーダル
  const openModal = (j) => {
    modalBody.innerHTML = `
      <div class="modal-head">
        <div class="company-logo" style="background:${j.color}">${escapeHtml(j.companyShort)}</div>
        <div>
          <h2 id="modal-title">${escapeHtml(j.title)}</h2>
          <p class="job-company">${escapeHtml(j.company)}</p>
          <div class="job-tags">
            ${j.isNew ? '<span class="tag new">NEW</span>' : ""}
            ${j.isRemote ? '<span class="tag remote">リモート可</span>' : ""}
            ${j.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </div>

      <dl class="modal-grid">
        <dt>勤務地</dt><dd>${escapeHtml(j.location)}</dd>
        <dt>雇用形態</dt><dd>${escapeHtml(j.employment)}</dd>
        <dt>想定給与</dt><dd>${escapeHtml(salaryText(j))}</dd>
        <dt>掲載日</dt><dd>${formatPosted(j.postedAt)}</dd>
      </dl>

      <div class="modal-section">
        <h3>仕事内容</h3>
        <p>${escapeHtml(j.summary)}</p>
      </div>

      <div class="modal-section">
        <h3>必須スキル</h3>
        <ul>${j.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
      </div>

      <div class="modal-section">
        <h3>歓迎スキル</h3>
        <ul>${j.preferred.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>
      </div>

      <div class="modal-section">
        <h3>福利厚生・働き方</h3>
        <div class="job-tags">
          ${j.benefits.map((b) => `<span class="tag">${escapeHtml(b)}</span>`).join("")}
        </div>
      </div>

      <div class="modal-section">
        <h3>応募する</h3>
        <form class="apply-form" id="apply-form">
          <input type="text" name="name" placeholder="お名前" required />
          <input type="email" name="email" placeholder="メールアドレス" required />
          <textarea name="message" placeholder="自己紹介・志望動機(任意)"></textarea>
          <div class="modal-actions">
            <button type="submit" class="btn btn-primary">この求人に応募する</button>
            <button type="button" class="btn btn-ghost" data-close>閉じる</button>
          </div>
        </form>
        <div class="apply-success" id="apply-success" hidden>応募ありがとうございます!担当者よりご連絡いたします。</div>
      </div>
    `;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    const applyForm = $("apply-form");
    applyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      applyForm.hidden = true;
      $("apply-success").hidden = false;
    });
  };

  const closeModal = () => {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  modal.addEventListener("click", (e) => {
    if (e.target.matches("[data-close]")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // XSS 対策
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  render();
})();
