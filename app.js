// Learn AI in 2027 — Interactive Roadmap Application Logic
(function () {
  "use strict";

  const STORAGE_KEY = "learn_ai_2027_progress_v1";
  const THEME_KEY = "learn_ai_2027_theme";
  const data = window.ROADMAP_DATA;

  const state = {
    completedTopics: new Set(),
    completedMilestones: new Set(),
    collapsedPhases: new Set(),
    hoursPerWeek: data.meta.defaultHoursPerWeek || 10,
    searchQuery: "",
    statusFilter: "all", // all | todo | done
    priorityFilter: "all" // all | core | recommended | advanced
  };

  // Load saved state
  function loadState() {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme === "light" || savedTheme === "dark") {
        document.documentElement.setAttribute("data-theme", savedTheme);
      }

      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.completedTopics)) {
        state.completedTopics = new Set(parsed.completedTopics);
      }
      if (Array.isArray(parsed.completedMilestones)) {
        state.completedMilestones = new Set(parsed.completedMilestones);
      }
      if (typeof parsed.hoursPerWeek === "number" && parsed.hoursPerWeek >= 4 && parsed.hoursPerWeek <= 40) {
        state.hoursPerWeek = parsed.hoursPerWeek;
      }
    } catch (err) {
      console.warn("Could not read saved progress from localStorage:", err);
    }
  }

  function saveState() {
    try {
      const payload = {
        completedTopics: Array.from(state.completedTopics),
        completedMilestones: Array.from(state.completedMilestones),
        hoursPerWeek: state.hoursPerWeek,
        updatedAt: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.warn("Could not persist progress:", err);
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Compute aggregate metrics
  function computeStats() {
    let totalTopics = 0;
    let doneTopics = 0;
    let totalCore = 0;
    let doneCore = 0;
    let totalHours = 0;
    let remainingHours = 0;
    let nextPhaseLabel = "Completed!";
    let foundNext = false;

    const phaseStats = data.phases.map((phase) => {
      let pTotal = phase.topics.length;
      let pDone = 0;
      phase.topics.forEach((t) => {
        totalTopics += 1;
        totalHours += t.hours;
        if (t.priority === "core") totalCore += 1;

        if (state.completedTopics.has(t.id)) {
          doneTopics += 1;
          pDone += 1;
          if (t.priority === "core") doneCore += 1;
        } else {
          remainingHours += t.hours;
        }
      });

      const milestoneDone = state.completedMilestones.has(phase.milestone.id);
      const pct = pTotal > 0 ? Math.round((pDone / pTotal) * 100) : 0;

      if (!foundNext && (pDone < pTotal || !milestoneDone)) {
        nextPhaseLabel = `Phase ${phase.number}`;
        foundNext = true;
      }

      return {
        id: phase.id,
        number: phase.number,
        shortTitle: phase.shortTitle,
        color: phase.color,
        done: pDone,
        total: pTotal,
        milestoneDone,
        pct
      };
    });

    const totalItems = totalTopics + data.phases.length;
    const doneItems = doneTopics + state.completedMilestones.size;
    const overallPct = totalItems > 0 ? Math.round((doneItems / totalItems) * 100) : 0;

    return {
      totalTopics,
      doneTopics,
      totalCore,
      doneCore,
      totalMilestones: data.phases.length,
      doneMilestones: state.completedMilestones.size,
      totalHours,
      remainingHours,
      overallPct,
      nextPhaseLabel,
      phaseStats
    };
  }

  function formatTargetDate(remainingHours, hoursPerWeek) {
    if (remainingHours <= 0) return "Finished!";
    const weeks = Math.ceil(remainingHours / Math.max(1, hoursPerWeek));
    const target = new Date();
    target.setDate(target.getDate() + weeks * 7);
    const formatted = target.toLocaleDateString("en-US", {
      month: "short",
      year: "numeric"
    });
    return `${formatted} (~${weeks}w)`;
  }

  // Update Hero Dashboard & Dependency Graph
  function updateDashboardAndMap() {
    const stats = computeStats();

    document.getElementById("overallPercent").textContent = `${stats.overallPct}%`;
    document.getElementById("overallProgressFill").style.width = `${stats.overallPct}%`;
    document.getElementById("overallProgressBarWrap").setAttribute("aria-valuenow", String(stats.overallPct));

    document.getElementById("topicsDoneStat").textContent = `${stats.doneTopics} / ${stats.totalTopics}`;
    document.getElementById("milestonesDoneStat").textContent = `${stats.doneMilestones} / ${stats.totalMilestones}`;
    document.getElementById("coreDoneStat").textContent = `${stats.doneCore} / ${stats.totalCore}`;
    document.getElementById("currentFocusStat").textContent = stats.nextPhaseLabel;

    document.getElementById("paceHoursVal").textContent = String(state.hoursPerWeek);
    document.getElementById("paceRange").value = String(state.hoursPerWeek);
    document.getElementById("remainingHoursVal").textContent = `${stats.remainingHours} hrs`;
    document.getElementById("targetDateVal").textContent = formatTargetDate(stats.remainingHours, state.hoursPerWeek);

    // Mini grid in dashboard
    const miniGrid = document.getElementById("phaseMiniGrid");
    miniGrid.innerHTML = stats.phaseStats
      .map(
        (ps) => `
        <a href="#${ps.id}" class="mini-phase-cell" data-jump="${ps.id}" title="Phase ${ps.number}: ${escapeHtml(ps.shortTitle)} (${ps.pct}%)">
          <div class="mini-phase-label">
            <span>P${ps.number}</span>
            <span>${ps.pct}%</span>
          </div>
          <div class="mini-phase-bar">
            <span style="width:${ps.pct}%; background:${ps.color}"></span>
          </div>
        </a>`
      )
      .join("");

    // Dependency Map
    const depMap = document.getElementById("dependencyMap");
    const phaseLookup = Object.fromEntries(data.phases.map((p) => [p.id, p]));
    depMap.innerHTML = data.phases
      .map((phase, idx) => {
        const ps = stats.phaseStats[idx];
        const depsLabel =
          phase.dependencies.length === 0
            ? "Entry Point • No prerequisites"
            : "Builds on " +
              phase.dependencies
                .map((d) => `Phase ${phaseLookup[d] ? phaseLookup[d].number : d}`)
                .join(" + ");
        const completedClass = ps.pct === 100 && ps.milestoneDone ? "completed" : "";

        return `
        <a href="#${phase.id}" class="map-node ${completedClass}" data-jump="${phase.id}" style="--node-color:${phase.color}">
          <div>
            <div class="map-node-top">
              <span class="map-node-num">PHASE ${phase.number}</span>
              <span class="map-node-weeks">${escapeHtml(phase.weeks)}</span>
            </div>
            <h3 class="map-node-title">${escapeHtml(phase.shortTitle)}</h3>
          </div>
          <div>
            <div class="map-node-deps">${escapeHtml(depsLabel)}</div>
            <div class="map-node-progress" style="margin-top:8px;">
              <div class="map-node-track">
                <div class="map-node-fill" style="width:${ps.pct}%"></div>
              </div>
              <span class="map-node-pct">${ps.done}/${ps.total}</span>
            </div>
          </div>
        </a>`;
      })
      .join("");
  }

  function topicMatchesFilters(topic, phase) {
    const isDone = state.completedTopics.has(topic.id);
    if (state.statusFilter === "todo" && isDone) return false;
    if (state.statusFilter === "done" && !isDone) return false;

    if (state.priorityFilter !== "all" && topic.priority !== state.priorityFilter) {
      return false;
    }

    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const haystack = [
        topic.title,
        topic.description,
        topic.category,
        ...(topic.skills || []),
        phase.title,
        phase.milestone.title,
        phase.milestone.deliverable
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  }

  // Render Phases Timeline
  function renderPhases() {
    const container = document.getElementById("phasesContainer");
    const banner = document.getElementById("activeFilterBanner");
    const bannerText = document.getElementById("activeFilterText");

    const hasActiveFilter =
      state.searchQuery !== "" || state.statusFilter !== "all" || state.priorityFilter !== "all";

    let visibleTopicsCount = 0;
    const htmlBlocks = [];

    data.phases.forEach((phase) => {
      const matchingTopics = phase.topics.filter((t) => topicMatchesFilters(t, phase));
      if (hasActiveFilter && matchingTopics.length === 0) {
        return;
      }
      visibleTopicsCount += matchingTopics.length;

      const pDoneCount = phase.topics.filter((t) => state.completedTopics.has(t.id)).length;
      const milestoneDone = state.completedMilestones.has(phase.milestone.id);
      const allPhaseDone = pDoneCount === phase.topics.length && milestoneDone;
      const isCollapsed = !hasActiveFilter && state.collapsedPhases.has(phase.id);

      const topicsHtml = matchingTopics
        .map((topic) => {
          const checked = state.completedTopics.has(topic.id);
          return `
          <div class="topic-item ${checked ? "is-done" : ""}" data-topic-card="${topic.id}">
            <label class="custom-check" aria-label="Mark ${escapeHtml(topic.title)} complete">
              <input type="checkbox" class="topic-checkbox" data-topic-id="${topic.id}" ${checked ? "checked" : ""} />
              <span class="checkmark">
                <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>
              </span>
            </label>
            <div class="topic-content">
              <div class="topic-top-row">
                <span class="topic-title" data-toggle-topic="${topic.id}">${escapeHtml(topic.title)}</span>
                <div class="topic-badges">
                  <span class="badge badge-${topic.priority}">${escapeHtml(topic.priority)}</span>
                  <span class="badge badge-hours">~${topic.hours}h</span>
                </div>
              </div>
              <p class="topic-desc">${escapeHtml(topic.description)}</p>
              <div class="skill-tags">
                ${topic.skills
                  .map(
                    (s) =>
                      `<button type="button" class="skill-tag" data-skill-filter="${escapeHtml(s)}">${escapeHtml(s)}</button>`
                  )
                  .join("")}
              </div>
            </div>
          </div>`;
        })
        .join("");

      const resourcesHtml = phase.resources
        .map(
          (r) => `
          <li>
            <a href="${escapeHtml(r.url)}" target="_blank" rel="noopener">${escapeHtml(r.title)} ↗</a>
            <span class="resource-type">${escapeHtml(r.type)}</span>
          </li>`
        )
        .join("");

      htmlBlocks.push(`
        <article id="${phase.id}" class="phase-card ${isCollapsed ? "collapsed" : ""}" style="--phase-color:${phase.color}">
          <div class="phase-header" data-toggle-phase="${phase.id}">
            <div class="phase-header-left">
              <div class="phase-meta-row">
                <span class="phase-num-badge">PHASE ${phase.number}</span>
                <span class="phase-time-badge">${escapeHtml(phase.weeks)} • ${phase.hours} hrs</span>
              </div>
              <h3 class="phase-title">${escapeHtml(phase.title)}</h3>
              <p class="phase-summary">${escapeHtml(phase.summary)}</p>
            </div>
            <div class="phase-header-right">
              <span class="phase-progress-pill ${allPhaseDone ? "all-done" : ""}">
                ${pDoneCount}/${phase.topics.length} topics ${milestoneDone ? "• ★ Shipped" : ""}
              </span>
              <svg class="chevron-icon" width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M12.78 5.22a.749.749 0 0 1 0 1.06l-4.25 4.25a.749.749 0 0 1-1.06 0L3.22 6.28a.749.749 0 1 1 1.06-1.06L8 8.939l3.72-3.719a.749.749 0 0 1 1.06 0Z"/>
              </svg>
            </div>
          </div>

          <div class="phase-body">
            <div class="why-2027-callout">
              <strong>Why this matters in 2027:</strong> ${escapeHtml(phase.why2027)}
            </div>

            <div class="phase-actions-bar">
              <span>Check off each skill as you build fluency:</span>
              <button type="button" class="btn-link" data-complete-phase="${phase.id}">
                ${pDoneCount === phase.topics.length ? "Uncheck phase topics" : "Mark all phase topics complete"}
              </button>
            </div>

            <div class="topics-list">
              ${topicsHtml}
            </div>

            <div class="phase-bottom-grid">
              <div class="milestone-box ${milestoneDone ? "is-done" : ""}">
                <div class="box-eyebrow">
                  <span>Phase ${phase.number} Milestone Project</span>
                  <span>${milestoneDone ? "SHIPPED ✓" : "PORTFOLIO DELIVERABLE"}</span>
                </div>
                <h4 class="milestone-title">${escapeHtml(phase.milestone.title)}</h4>
                <p class="milestone-desc">${escapeHtml(phase.milestone.deliverable)}</p>
                <label class="milestone-check-label">
                  <span class="custom-check" style="margin-top:0">
                    <input type="checkbox" class="milestone-checkbox" data-milestone-id="${phase.milestone.id}" ${milestoneDone ? "checked" : ""} />
                    <span class="checkmark">
                      <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor"><path d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>
                    </span>
                  </span>
                  <span>${milestoneDone ? "Milestone Project Shipped!" : "Mark Milestone Shipped"}</span>
                </label>
              </div>

              <div class="resources-box">
                <div class="box-eyebrow" style="color:var(--accent-blue)">
                  <span>Curated Free & Official Resources</span>
                </div>
                <ul class="resources-list">
                  ${resourcesHtml}
                </ul>
              </div>
            </div>
          </div>
        </article>
      `);
    });

    if (hasActiveFilter) {
      banner.classList.remove("hidden");
      bannerText.textContent = `Showing ${visibleTopicsCount} matching topic${visibleTopicsCount === 1 ? "" : "s"} across ${htmlBlocks.length} phase${htmlBlocks.length === 1 ? "" : "s"}.`;
    } else {
      banner.classList.add("hidden");
    }

    if (htmlBlocks.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p><strong>No topics matched your current filter.</strong></p>
          <p>Try clearing your search query or switching status/tier filters.</p>
        </div>`;
    } else {
      container.innerHTML = htmlBlocks.join("");
    }
  }

  // Render static sections (Shifts, Stack, FAQ)
  function renderStaticSections() {
    const shiftsGrid = document.getElementById("shiftsGrid");
    shiftsGrid.innerHTML = data.shifts2027
      .map(
        (s) => `
        <div class="shift-card">
          <span class="shift-tag">${escapeHtml(s.tag)}</span>
          <div class="shift-old">
            <span class="shift-label">2023–2025 Legacy Habit</span>
            ${escapeHtml(s.oldWay)}
          </div>
          <div class="shift-new">
            <span class="shift-label">2027 Engineering Standard</span>
            ${escapeHtml(s.newWay)}
          </div>
        </div>`
      )
      .join("");

    const stackGrid = document.getElementById("stackGrid");
    stackGrid.innerHTML = data.techStack2027
      .map(
        (group) => `
        <div class="stack-card">
          <h3>${escapeHtml(group.category)}</h3>
          <div class="stack-items">
            ${group.items
              .map(
                (item) =>
                  `<button type="button" class="stack-chip" data-skill-filter="${escapeHtml(item)}">${escapeHtml(item)}</button>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");

    const faqList = document.getElementById("faqList");
    faqList.innerHTML = data.faq
      .map(
        (item, idx) => `
        <details class="faq-item" ${idx === 0 ? "open" : ""}>
          <summary>${escapeHtml(item.q)}</summary>
          <p>${escapeHtml(item.a)}</p>
        </details>`
      )
      .join("");
  }

  function generateMarkdownSnippet() {
    const stats = computeStats();
    const lines = [
      `### My 2027 AI Engineer Roadmap Progress (${stats.overallPct}%)`,
      ``,
      `![Learn AI 2027 Progress](https://img.shields.io/badge/Learn_AI_2027-${stats.overallPct}%25_Complete-2ea043?style=flat-square)`,
      `**Topics Mastered:** ${stats.doneTopics}/${stats.totalTopics} | **Milestones Shipped:** ${stats.doneMilestones}/${stats.totalMilestones}`,
      ``
    ];

    stats.phaseStats.forEach((ps) => {
      const check = ps.pct === 100 && ps.milestoneDone ? "x" : " ";
      lines.push(`- [${check}] **Phase ${ps.number}: ${ps.shortTitle}** — ${ps.done}/${ps.total} topics${ps.milestoneDone ? " (Milestone Shipped)" : ""}`);
    });

    lines.push(``, `Track yours at: ${data.meta.pagesUrl}`);
    return lines.join("\n");
  }

  function applyFilterBySkill(term) {
    const clean = term.split("/")[0].split("+")[0].trim();
    const input = document.getElementById("searchInput");
    input.value = clean;
    state.searchQuery = clean;
    renderPhases();
    document.getElementById("roadmap").scrollIntoView({ behavior: "smooth" });
  }

  function toggleTopic(topicId) {
    if (state.completedTopics.has(topicId)) {
      state.completedTopics.delete(topicId);
    } else {
      state.completedTopics.add(topicId);
    }
    saveState();
    updateDashboardAndMap();
    renderPhases();
  }

  function bindEvents() {
    // Theme toggle
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (_) {}
    });

    // Pace range slider
    document.getElementById("paceRange").addEventListener("input", (e) => {
      state.hoursPerWeek = Number(e.target.value) || 10;
      saveState();
      updateDashboardAndMap();
    });

    // Search input & '/' shortcut
    const searchInput = document.getElementById("searchInput");
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value.trim();
      renderPhases();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "/" && document.activeElement !== searchInput && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === "Escape") {
        document.getElementById("exportModal").classList.add("hidden");
      }
    });

    // Status filter pills
    document.getElementById("statusFilterGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-status]");
      if (!btn) return;
      state.statusFilter = btn.getAttribute("data-status");
      document.querySelectorAll("#statusFilterGroup .filter-pill").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      renderPhases();
    });

    // Priority filter pills
    document.getElementById("priorityFilterGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-priority]");
      if (!btn) return;
      state.priorityFilter = btn.getAttribute("data-priority");
      document.querySelectorAll("#priorityFilterGroup .filter-pill").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");
      renderPhases();
    });

    // Reset filters
    document.getElementById("clearFiltersBtn").addEventListener("click", () => {
      state.searchQuery = "";
      state.statusFilter = "all";
      state.priorityFilter = "all";
      searchInput.value = "";
      document.querySelectorAll("#statusFilterGroup .filter-pill").forEach((el, i) => el.classList.toggle("active", i === 0));
      document.querySelectorAll("#priorityFilterGroup .filter-pill").forEach((el, i) => el.classList.toggle("active", i === 0));
      renderPhases();
    });

    // Expand / Collapse all
    document.getElementById("expandAllBtn").addEventListener("click", () => {
      state.collapsedPhases.clear();
      renderPhases();
    });

    document.getElementById("collapseAllBtn").addEventListener("click", () => {
      data.phases.forEach((p) => state.collapsedPhases.add(p.id));
      renderPhases();
    });

    // Event delegation on phases container
    const phasesContainer = document.getElementById("phasesContainer");
    phasesContainer.addEventListener("change", (e) => {
      const topicCb = e.target.closest(".topic-checkbox");
      if (topicCb) {
        toggleTopic(topicCb.getAttribute("data-topic-id"));
        return;
      }

      const msCb = e.target.closest(".milestone-checkbox");
      if (msCb) {
        const msId = msCb.getAttribute("data-milestone-id");
        if (state.completedMilestones.has(msId)) {
          state.completedMilestones.delete(msId);
        } else {
          state.completedMilestones.add(msId);
        }
        saveState();
        updateDashboardAndMap();
        renderPhases();
      }
    });

    phasesContainer.addEventListener("click", (e) => {
      const skillBtn = e.target.closest("[data-skill-filter]");
      if (skillBtn) {
        applyFilterBySkill(skillBtn.getAttribute("data-skill-filter"));
        return;
      }

      const toggleTitle = e.target.closest("[data-toggle-topic]");
      if (toggleTitle) {
        toggleTopic(toggleTitle.getAttribute("data-toggle-topic"));
        return;
      }

      const completePhaseBtn = e.target.closest("[data-complete-phase]");
      if (completePhaseBtn) {
        const phaseId = completePhaseBtn.getAttribute("data-complete-phase");
        const phase = data.phases.find((p) => p.id === phaseId);
        if (!phase) return;
        const allChecked = phase.topics.every((t) => state.completedTopics.has(t.id));
        phase.topics.forEach((t) => {
          if (allChecked) state.completedTopics.delete(t.id);
          else state.completedTopics.add(t.id);
        });
        saveState();
        updateDashboardAndMap();
        renderPhases();
        return;
      }

      const phaseHeader = e.target.closest("[data-toggle-phase]");
      if (phaseHeader) {
        const phaseId = phaseHeader.getAttribute("data-toggle-phase");
        if (state.collapsedPhases.has(phaseId)) {
          state.collapsedPhases.delete(phaseId);
        } else {
          state.collapsedPhases.add(phaseId);
        }
        renderPhases();
      }
    });

    // Click skill chip in Tech Stack section
    document.getElementById("stackGrid").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-skill-filter]");
      if (chip) {
        applyFilterBySkill(chip.getAttribute("data-skill-filter"));
      }
    });

    // Jump & highlight phase from Dependency Map or Mini Grid
    document.addEventListener("click", (e) => {
      const jumpEl = e.target.closest("[data-jump]");
      if (!jumpEl) return;
      const phaseId = jumpEl.getAttribute("data-jump");
      if (state.collapsedPhases.has(phaseId)) {
        state.collapsedPhases.delete(phaseId);
        renderPhases();
      }
      setTimeout(() => {
        const card = document.getElementById(phaseId);
        if (card) {
          card.classList.add("highlight-pulse");
          setTimeout(() => card.classList.remove("highlight-pulse"), 1400);
        }
      }, 60);
    });

    // Share / Export Modal
    const modal = document.getElementById("exportModal");
    document.getElementById("openExportBtn").addEventListener("click", () => {
      document.getElementById("markdownShareBox").value = generateMarkdownSnippet();
      document.getElementById("copyFeedback").textContent = "";
      modal.classList.remove("hidden");
    });

    document.getElementById("closeExportBtn").addEventListener("click", () => {
      modal.classList.add("hidden");
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });

    document.getElementById("copyMarkdownBtn").addEventListener("click", async () => {
      const box = document.getElementById("markdownShareBox");
      try {
        await navigator.clipboard.writeText(box.value);
        document.getElementById("copyFeedback").textContent = "Copied to clipboard!";
      } catch (_) {
        box.select();
        document.execCommand("copy");
        document.getElementById("copyFeedback").textContent = "Copied!";
      }
    });

    document.getElementById("downloadJsonBtn").addEventListener("click", () => {
      const payload = {
        completedTopics: Array.from(state.completedTopics),
        completedMilestones: Array.from(state.completedMilestones),
        hoursPerWeek: state.hoursPerWeek,
        exportedAt: new Date().toISOString()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "learn-ai-2027-progress.json";
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (Array.isArray(parsed.completedTopics)) {
            state.completedTopics = new Set(parsed.completedTopics);
          }
          if (Array.isArray(parsed.completedMilestones)) {
            state.completedMilestones = new Set(parsed.completedMilestones);
          }
          if (typeof parsed.hoursPerWeek === "number") {
            state.hoursPerWeek = parsed.hoursPerWeek;
          }
          saveState();
          updateDashboardAndMap();
          renderPhases();
          document.getElementById("markdownShareBox").value = generateMarkdownSnippet();
          document.getElementById("copyFeedback").textContent = "Progress imported!";
        } catch (_) {
          alert("Invalid JSON progress file.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (!confirm("Reset all checked topics and shipped milestones? This cannot be undone.")) return;
      state.completedTopics.clear();
      state.completedMilestones.clear();
      saveState();
      updateDashboardAndMap();
      renderPhases();
      document.getElementById("markdownShareBox").value = generateMarkdownSnippet();
      document.getElementById("copyFeedback").textContent = "Progress reset.";
    });
  }

  // Initialize
  loadState();
  renderStaticSections();
  updateDashboardAndMap();
  renderPhases();
  bindEvents();
})();
