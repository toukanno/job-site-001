(() => {
  const state = {
    filter: "all",
    keyword: "",
    location: "",
    type: "",
    visibleCount: 6,
    bookmarks: new Set(),
  };

  const $ = (sel) => document.querySelector(sel);

  function animateNumber(el, target, duration = 1200) {
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(target * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  function renderCategories() {
    const grid = $("#categoryGrid");
    grid.innerHTML = CATEGORIES.map(c => `
      <div class="category-card" data-category="${c.name}">
        <div class="category-icon" style="background:${c.bg}">${c.icon}</div>
        <h3>${c.name}</h3>
        <span>${c.count.toLocaleString()}件</span>
      </div>
    `).join("");

    grid.querySelectorAll(".category-card").forEach(card => {
      card.addEventListener("click", () => {
        const cat = card.dataset.category;
        setFilter(cat);
        document.querySelector("#jobs").scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  function filteredJobs() {
    return JOBS.filter(job => {
      if (state.filter !== "all" && job.category !== state.filter) return false;
      if (state.location && job.location !== state.location && job.remote !== "フルリモート") return false;
      if (state.type && job.type !== state.type) return false;
      if (state.keyword) {
        const hay = (job.title + job.company + job.tags.join(" ") + job.category).toLowerCase();
        if (!hay.includes(state.keyword.toLowerCase())) return false;
      }
      return true;
    });
  }

  function renderJobs() {
    const grid = $("#jobGrid");
    const list = filteredJobs();
    const visible = list.slice(0, state.visibleCount);
    $("#jobCount").textContent = list.length;

    if (visible.length === 0) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:var(--ink-soft);">
        <p style="font-size:1.05rem;">条件に合う求人が見つかりませんでした。</p>
        <p style="font-size:0.9rem;margin-top:8px;">フィルターを変更してお試しください。</p>
      </div>`;
      $("#loadMore").style.display = "none";
      return;
    }

    grid.innerHTML = visible.map(job => `
      <article class="job-card" data-id="${job.id}">
        <div class="job-head">
          <div class="company-logo" style="background:${job.companyColor}">${job.companyShort}</div>
          <div class="job-meta-top">
            <h3>${job.title}</h3>
            <div class="job-company">${job.company}</div>
          </div>
          ${job.badge ? `<span class="job-badge ${job.badgeType}">${job.badge}</span>` : ""}
        </div>
        <div class="job-info">
          <span>📍 ${job.location}</span>
          <span>💼 ${job.type}</span>
          <span>🏠 ${job.remote}</span>
        </div>
        <div class="job-tags">
          ${job.tags.map(t => `<span class="job-tag">${t}</span>`).join("")}
        </div>
        <div class="job-foot">
          <div class="job-salary">${job.salary}<small>年収</small></div>
          <button class="bookmark${state.bookmarks.has(job.id) ? " active" : ""}" data-bookmark="${job.id}" aria-label="保存">★</button>
        </div>
      </article>
    `).join("");

    $("#loadMore").style.display = list.length > state.visibleCount ? "" : "none";

    grid.querySelectorAll(".job-card").forEach(card => {
      card.addEventListener("click", (e) => {
        if (e.target.closest(".bookmark")) return;
        const id = Number(card.dataset.id);
        openJobModal(id);
      });
    });

    grid.querySelectorAll(".bookmark").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = Number(btn.dataset.bookmark);
        if (state.bookmarks.has(id)) state.bookmarks.delete(id);
        else state.bookmarks.add(id);
        btn.classList.toggle("active");
      });
    });
  }

  function renderCompanies() {
    const grid = $("#companyGrid");
    grid.innerHTML = COMPANIES.map(c => `
      <div class="company-card">
        <div class="company-logo" style="background:${c.color}">${c.short}</div>
        <h3>${c.name}</h3>
        <p>${c.industry}</p>
        <div class="open-jobs">公開求人 ${c.openJobs}件</div>
      </div>
    `).join("");
  }

  function openJobModal(id) {
    const job = JOBS.find(j => j.id === id);
    if (!job) return;
    $("#modalBody").innerHTML = `
      <div class="modal-body">
        <div class="modal-company">
          <div class="company-logo" style="background:${job.companyColor};width:56px;height:56px;font-size:1.4rem;">${job.companyShort}</div>
          <div>
            <h2>${job.title}</h2>
            <p style="color:var(--ink-soft);">${job.company}</p>
          </div>
        </div>
        <div class="modal-meta">
          <div><strong>勤務地</strong>${job.location}</div>
          <div><strong>雇用形態</strong>${job.type}</div>
          <div><strong>働き方</strong>${job.remote}</div>
          <div><strong>年収</strong>${job.salary}</div>
        </div>
        <div class="modal-section">
          <h4>仕事内容</h4>
          <p>${job.description}</p>
        </div>
        <div class="modal-section">
          <h4>応募要件</h4>
          <ul style="padding-left:20px;color:var(--ink-soft);">
            ${job.requirements.map(r => `<li>${r}</li>`).join("")}
          </ul>
        </div>
        <div class="modal-section">
          <h4>待遇・福利厚生</h4>
          <div class="job-tags" style="margin-top:8px;">
            ${job.benefits.map(b => `<span class="job-tag">${b}</span>`).join("")}
          </div>
        </div>
        <div class="modal-section">
          <h4>必要スキル</h4>
          <div class="job-tags" style="margin-top:8px;">
            ${job.tags.map(t => `<span class="job-tag">${t}</span>`).join("")}
          </div>
        </div>
        <div class="modal-actions">
          <button class="btn btn-primary" style="flex:1;">この求人に応募する</button>
          <button class="btn btn-outline">後で見る</button>
        </div>
      </div>
    `;
    const modal = $("#jobModal");
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    $("#jobModal").hidden = true;
    document.body.style.overflow = "";
  }

  function setFilter(filter) {
    state.filter = filter;
    state.visibleCount = 6;
    document.querySelectorAll(".chip").forEach(chip => {
      chip.classList.toggle("active", chip.dataset.filter === filter);
    });
    renderJobs();
  }

  function bindEvents() {
    document.querySelectorAll(".chip").forEach(chip => {
      chip.addEventListener("click", () => setFilter(chip.dataset.filter));
    });

    $("#loadMore").addEventListener("click", () => {
      state.visibleCount += 6;
      renderJobs();
    });

    $("#heroSearch").addEventListener("submit", (e) => {
      e.preventDefault();
      state.keyword = $("#searchKeyword").value.trim();
      state.location = $("#searchLocation").value;
      state.type = $("#searchType").value;
      state.visibleCount = 6;
      renderJobs();
      document.querySelector("#jobs").scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll("[data-close]").forEach(el => {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function init() {
    renderCategories();
    renderJobs();
    renderCompanies();
    bindEvents();
    animateNumber($("#statJobs"), 8492);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
