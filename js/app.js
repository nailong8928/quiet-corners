/* ==========================================================================
   Quiet Corners — Main Application Controller
   Filters, Recommend Now, Add/Delete Corners, Share Modal, Theme & i18n
   ========================================================================== */

(function (global) {
  "use strict";

  var THEME_KEY = "quiet_corners_theme";

  var state = {
    activity: "all",
    minQuietness: "all",
    time: "all",
    outlet: "all",
    recommendOpen: false,
    activeShareCorner: null
  };

  var toastTimer = null;

  /* ---------- Theme ---------- */
  function getSavedTheme() {
    try {
      var saved = localStorage.getItem(THEME_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (e) {
      // Ignore storage access errors
    }
    if (
      global.matchMedia &&
      global.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      return "dark";
    }
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {
      // Ignore storage access errors
    }
    updateThemeButton(theme);
  }

  function updateThemeButton(theme) {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var i18n = global.QuietI18n;
    var label = theme === "dark" ? i18n.t("themeLight") : i18n.t("themeDark");
    var icon = theme === "dark" ? "☀" : "☾";
    btn.textContent = icon + " " + label;
    btn.setAttribute("aria-label", i18n.t("themeToggleAria"));
  }

  /* ---------- Toast ---------- */
  function showToast(message) {
    var toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 2400);
  }

  /* ---------- Translations ---------- */
  function applyStaticTranslations() {
    var i18n = global.QuietI18n;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = i18n.t(el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", i18n.t(el.getAttribute("data-i18n-placeholder")));
    });

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.textContent = i18n.t("langToggle");
      langBtn.setAttribute("aria-label", i18n.t("langToggleAria"));
    }

    var currentTheme =
      document.documentElement.getAttribute("data-theme") || "light";
    updateThemeButton(currentTheme);
  }

  /* ---------- Filtering ---------- */
  function getFilteredCorners() {
    var all = global.QuietData.getAllCorners();
    return all.filter(function (c) {
      if (
        state.activity !== "all" &&
        (!c.activities || c.activities.indexOf(state.activity) === -1)
      ) {
        return false;
      }
      if (state.minQuietness !== "all") {
        var minQ = Number(state.minQuietness);
        if ((Number(c.quietness) || 0) < minQ) return false;
      }
      if (
        state.time !== "all" &&
        (!c.bestTimes || c.bestTimes.indexOf(state.time) === -1)
      ) {
        return false;
      }
      if (state.outlet === "yes" && !c.hasOutlet) return false;
      if (state.outlet === "no" && c.hasOutlet) return false;
      return true;
    });
  }

  function hasActiveFilters() {
    return (
      state.activity !== "all" ||
      state.minQuietness !== "all" ||
      state.time !== "all" ||
      state.outlet !== "all"
    );
  }

  function resetFilters() {
    state.activity = "all";
    state.minQuietness = "all";
    state.time = "all";
    state.outlet = "all";

    var ids = ["filter-activity", "filter-quietness", "filter-time", "filter-outlet"];
    ids.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = "all";
    });
    renderWall();
  }

  /* ---------- Card Builder ---------- */
  function createQuietnessBadge(score) {
    var i18n = global.QuietI18n;
    var badge = document.createElement("div");
    badge.className = "quietness-badge";
    badge.setAttribute("title", i18n.t("quietnessLabel") + " " + score + "/5");

    var dots = document.createElement("span");
    dots.className = "quietness-dots";
    dots.setAttribute("aria-hidden", "true");

    for (var i = 1; i <= 5; i++) {
      var dot = document.createElement("span");
      dot.className = "quietness-dot" + (i <= score ? " is-filled" : "");
      dots.appendChild(dot);
    }

    var text = document.createElement("span");
    text.className = "quietness-score";
    text.textContent = score + "/5";

    badge.appendChild(dots);
    badge.appendChild(text);
    return badge;
  }

  function createMetaRow(labelText, valueNodeOrText) {
    var row = document.createElement("div");
    row.className = "meta-row";

    var label = document.createElement("span");
    label.className = "meta-label";
    label.textContent = labelText;

    var value = document.createElement("span");
    value.className = "meta-value";
    if (typeof valueNodeOrText === "string") {
      value.textContent = valueNodeOrText;
    } else {
      value.appendChild(valueNodeOrText);
    }

    row.appendChild(label);
    row.appendChild(value);
    return row;
  }

  function renderCornerCard(corner, options) {
    var i18n = global.QuietI18n;
    var opts = options || {};

    var card = document.createElement("article");
    card.className = "corner-card";
    card.setAttribute("data-id", corner.id);

    // Optional recommendation rank & reason
    if (opts.rank) {
      var rankRow = document.createElement("div");
      rankRow.className = "recommend-rank";
      var rankBadge = document.createElement("span");
      rankBadge.className = "recommend-rank-badge";
      rankBadge.textContent = String(opts.rank);
      rankRow.appendChild(rankBadge);
      rankRow.appendChild(
        document.createTextNode(
          (opts.reasonKeys || [])
            .map(function (k) {
              return i18n.t(k);
            })
            .join(" · ")
        )
      );
      card.appendChild(rankRow);
    }

    // Top row: title + quietness meter
    var top = document.createElement("div");
    top.className = "card-top";

    var titleWrap = document.createElement("div");
    titleWrap.className = "card-title-wrap";

    var title = document.createElement("h3");
    title.className = "card-title";
    title.textContent = i18n.pickText(corner.name);
    titleWrap.appendChild(title);

    if (!corner.isPreset) {
      var userBadge = document.createElement("span");
      userBadge.className = "user-badge";
      userBadge.textContent = i18n.t("userAddedBadge");
      titleWrap.appendChild(userBadge);
    }

    top.appendChild(titleWrap);
    top.appendChild(createQuietnessBadge(corner.quietness));
    card.appendChild(top);

    // Location subtitle
    var loc = document.createElement("p");
    loc.className = "card-location";
    loc.textContent = i18n.pickText(corner.location);
    card.appendChild(loc);

    // Activities pills
    var actList = document.createElement("ul");
    actList.className = "activity-list";
    (corner.activities || []).forEach(function (act) {
      var li = document.createElement("li");
      li.className = "activity-tag";
      li.textContent = i18n.t("activity_" + act);
      actList.appendChild(li);
    });
    card.appendChild(actList);

    // Metadata block
    var meta = document.createElement("div");
    meta.className = "card-meta";

    var timeLabels = (corner.bestTimes || [])
      .map(function (slot) {
        return i18n.t("time_" + slot);
      })
      .join(" / ");
    meta.appendChild(createMetaRow(i18n.t("bestTimeLabel"), timeLabels));

    var outletPill = document.createElement("span");
    outletPill.className =
      "outlet-pill " + (corner.hasOutlet ? "has-outlet" : "no-outlet");
    outletPill.textContent = corner.hasOutlet
      ? i18n.t("outletYes")
      : i18n.t("outletNo");
    meta.appendChild(createMetaRow(i18n.t("outletLabel"), outletPill));

    meta.appendChild(
      createMetaRow(i18n.t("lightingLabel"), i18n.pickText(corner.lighting))
    );

    card.appendChild(meta);

    // Tip
    var tipText = i18n.pickText(corner.tip);
    if (tipText) {
      var tip = document.createElement("p");
      tip.className = "card-tip";
      tip.textContent = tipText;
      card.appendChild(tip);
    }

    // Actions row
    var actions = document.createElement("div");
    actions.className = "card-actions";

    if (!corner.isPreset) {
      var delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn-text is-danger";
      delBtn.textContent = i18n.t("btnDelete");
      delBtn.addEventListener("click", function () {
        if (global.confirm(i18n.t("confirmDelete"))) {
          global.QuietData.deleteUserCorner(corner.id);
          renderWall();
          if (state.recommendOpen) renderRecommendations();
          showToast(i18n.t("toastDeleted"));
        }
      });
      actions.appendChild(delBtn);
    }

    var shareBtn = document.createElement("button");
    shareBtn.type = "button";
    shareBtn.className = "btn-text";
    shareBtn.textContent = i18n.t("btnShare");
    shareBtn.addEventListener("click", function () {
      openShareModal(corner);
    });
    actions.appendChild(shareBtn);

    card.appendChild(actions);
    return card;
  }

  /* ---------- Render Wall ---------- */
  function renderWall() {
    var i18n = global.QuietI18n;
    var corners = getFilteredCorners();
    var grid = document.getElementById("corners-grid");
    var emptyEl = document.getElementById("empty-state");
    var countEl = document.getElementById("wall-count");
    var resetBtn = document.getElementById("btn-reset-filters");

    if (countEl) {
      countEl.textContent = "";
      countEl.appendChild(document.createTextNode(i18n.t("wallCountPrefix")));
      var strong = document.createElement("strong");
      strong.textContent = String(corners.length);
      countEl.appendChild(strong);
      countEl.appendChild(document.createTextNode(i18n.t("wallCountSuffix")));
    }

    if (resetBtn) {
      resetBtn.hidden = !hasActiveFilters();
    }

    if (!grid) return;
    grid.textContent = "";

    if (corners.length === 0) {
      grid.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    grid.hidden = false;
    if (emptyEl) emptyEl.hidden = true;

    corners.forEach(function (corner) {
      grid.appendChild(renderCornerCard(corner));
    });
  }

  /* ---------- Recommend Now ---------- */
  function renderRecommendations(overrideHour) {
    var i18n = global.QuietI18n;
    var section = document.getElementById("recommend-section");
    var grid = document.getElementById("recommend-grid");
    var meta = document.getElementById("recommend-meta");
    if (!section || !grid || !meta) return;

    var allCorners = global.QuietData.getAllCorners();
    var result = global.QuietRecommender.recommendNow(allCorners, overrideHour);

    meta.textContent =
      i18n.t("recommendMetaPrefix") +
      result.timeLabel +
      i18n.t("recommendMetaMiddle") +
      i18n.t("time_" + result.slot) +
      i18n.t("recommendMetaSuffix");

    grid.textContent = "";
    result.items.forEach(function (entry, index) {
      grid.appendChild(
        renderCornerCard(entry.corner, {
          rank: index + 1,
          reasonKeys: entry.reasonKeys
        })
      );
    });

    section.hidden = false;
    state.recommendOpen = true;
  }

  function closeRecommendations() {
    var section = document.getElementById("recommend-section");
    if (section) section.hidden = true;
    state.recommendOpen = false;
  }

  /* ---------- Add Corner Modal ---------- */
  function openAddModal() {
    var modal = document.getElementById("add-modal");
    var form = document.getElementById("add-corner-form");
    var err = document.getElementById("form-error");
    if (form) form.reset();
    if (err) {
      err.textContent = "";
      err.hidden = true;
    }
    if (modal) modal.hidden = false;
    var nameInput = document.getElementById("input-name");
    if (nameInput) nameInput.focus();
  }

  function closeAddModal() {
    var modal = document.getElementById("add-modal");
    if (modal) modal.hidden = true;
  }

  function handleAddSubmit(event) {
    event.preventDefault();
    var i18n = global.QuietI18n;
    var form = event.target;
    var err = document.getElementById("form-error");

    var name = form.elements["name"].value.trim();
    var location = form.elements["location"].value.trim();
    var lighting = form.elements["lighting"].value.trim();
    var tip = form.elements["tip"].value.trim();
    var quietness = Number(form.elements["quietness"].value) || 4;
    var hasOutlet = form.elements["hasOutlet"].value === "yes";

    var activities = [];
    form.querySelectorAll('input[name="activities"]:checked').forEach(function (cb) {
      activities.push(cb.value);
    });

    var bestTimes = [];
    form.querySelectorAll('input[name="bestTimes"]:checked').forEach(function (cb) {
      bestTimes.push(cb.value);
    });

    if (!name || !location || !lighting) {
      err.textContent = i18n.t("errRequired");
      err.hidden = false;
      return;
    }
    if (activities.length === 0) {
      err.textContent = i18n.t("errActivities");
      err.hidden = false;
      return;
    }
    if (bestTimes.length === 0) {
      err.textContent = i18n.t("errTimes");
      err.hidden = false;
      return;
    }

    global.QuietData.addUserCorner({
      name: name,
      location: location,
      quietness: quietness,
      activities: activities,
      bestTimes: bestTimes,
      hasOutlet: hasOutlet,
      lighting: lighting,
      tip: tip
    });

    closeAddModal();
    renderWall();
    if (state.recommendOpen) renderRecommendations();
    showToast(i18n.t("toastAdded"));
  }

  /* ---------- Share Modal ---------- */
  function openShareModal(corner) {
    state.activeShareCorner = corner;
    var modal = document.getElementById("share-modal");
    var canvas = document.getElementById("share-canvas");
    if (modal) modal.hidden = false;
    if (canvas) {
      global.QuietShare.renderShareCard(canvas, corner);
    }
  }

  function closeShareModal() {
    var modal = document.getElementById("share-modal");
    if (modal) modal.hidden = true;
    state.activeShareCorner = null;
  }

  /* ---------- Event Binding ---------- */
  function bindEvents() {
    var i18n = global.QuietI18n;

    var themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var current =
          document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }

    var langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        var next = i18n.getLang() === "zh" ? "en" : "zh";
        i18n.setLang(next);
        applyStaticTranslations();
        renderWall();
        if (state.recommendOpen) renderRecommendations();
        if (state.activeShareCorner) {
          var canvas = document.getElementById("share-canvas");
          if (canvas) {
            global.QuietShare.renderShareCard(canvas, state.activeShareCorner);
          }
        }
      });
    }

    // Filters
    var filterMap = {
      "filter-activity": "activity",
      "filter-quietness": "minQuietness",
      "filter-time": "time",
      "filter-outlet": "outlet"
    };
    Object.keys(filterMap).forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("change", function () {
        state[filterMap[id]] = el.value;
        renderWall();
      });
    });

    var resetBtn = document.getElementById("btn-reset-filters");
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    var emptyResetBtn = document.getElementById("btn-empty-reset");
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetFilters);

    // Recommend Now
    var recBtn = document.getElementById("btn-recommend-now");
    if (recBtn) {
      recBtn.addEventListener("click", function () {
        renderRecommendations();
        var section = document.getElementById("recommend-section");
        if (section) section.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }

    var closeRecBtn = document.getElementById("btn-close-recommend");
    if (closeRecBtn) closeRecBtn.addEventListener("click", closeRecommendations);

    // Add Corner Modal
    var addBtn = document.getElementById("btn-add-corner");
    if (addBtn) addBtn.addEventListener("click", openAddModal);

    var closeAddBtn = document.getElementById("btn-close-add");
    if (closeAddBtn) closeAddBtn.addEventListener("click", closeAddModal);

    var cancelAddBtn = document.getElementById("btn-cancel-add");
    if (cancelAddBtn) cancelAddBtn.addEventListener("click", closeAddModal);

    var addModal = document.getElementById("add-modal");
    if (addModal) {
      addModal.addEventListener("click", function (e) {
        if (e.target === addModal) closeAddModal();
      });
    }

    var addForm = document.getElementById("add-corner-form");
    if (addForm) addForm.addEventListener("submit", handleAddSubmit);

    // Share Modal
    var closeShareBtn = document.getElementById("btn-close-share");
    if (closeShareBtn) closeShareBtn.addEventListener("click", closeShareModal);

    var shareModal = document.getElementById("share-modal");
    if (shareModal) {
      shareModal.addEventListener("click", function (e) {
        if (e.target === shareModal) closeShareModal();
      });
    }

    var downloadBtn = document.getElementById("btn-download-card");
    if (downloadBtn) {
      downloadBtn.addEventListener("click", function () {
        if (!state.activeShareCorner) return;
        var canvas = document.getElementById("share-canvas");
        global.QuietShare.downloadCanvasPng(canvas, state.activeShareCorner);
        showToast(i18n.t("toastDownloaded"));
      });
    }

    var copyBtn = document.getElementById("btn-copy-text");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        if (!state.activeShareCorner) return;
        var text = global.QuietShare.buildShareText(state.activeShareCorner);
        global.QuietShare.copyTextToClipboard(text).then(function () {
          showToast(i18n.t("toastCopied"));
        });
      });
    }

    // Escape key closes open modal
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAddModal();
        closeShareModal();
      }
    });
  }

  function init() {
    var i18n = global.QuietI18n;
    document.documentElement.lang = i18n.getLang() === "zh" ? "zh-CN" : "en";

    applyTheme(getSavedTheme());
    applyStaticTranslations();
    renderWall();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
