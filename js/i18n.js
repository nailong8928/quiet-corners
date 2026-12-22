/* ==========================================================================
   Quiet Corners — Bilingual (ZH / EN) Dictionary & Language Helper
   ========================================================================== */

(function (global) {
  "use strict";

  var STORAGE_KEY = "quiet_corners_lang";

  var DICTIONARY = {
    zh: {
      brandName: "Quiet Corners",
      heroEyebrow: "校园安静角落 · 轻记录与共享",
      heroTitle: "找到此刻最适合你的安静角落",
      heroSubtitle:
        "不用再靠口口相传。记录校园里安静自习、发呆或拍风景的好去处，按光线、插座与时间段轻松发现下一处栖息地。",
      btnRecommendNow: "现在推荐",
      btnAddCorner: "+ 添加角落",
      langToggle: "EN",
      langToggleAria: "切换到英文",
      themeLight: "浅色",
      themeDark: "深色",
      themeToggleAria: "切换深浅色模式",

      filterActivity: "适合做什么",
      filterQuietness: "安静程度",
      filterTime: "最佳时间段",
      filterOutlet: "电源插座",
      filterAll: "全部",
      quietnessAny: "不限",
      quietness3Plus: "3 分及以上（较安静）",
      quietness4Plus: "4 分及以上（很安静）",
      quietness5Only: "5 分（极安静）",
      outletAny: "不限",
      outletOnlyYes: "仅看有插座",
      outletOnlyNo: "无插座也可 / 户外",
      btnResetFilters: "重置筛选",

      wallCountPrefix: "当前显示 ",
      wallCountSuffix: " 个安静角落",
      quietnessLabel: "安静度",
      bestTimeLabel: "最佳时段",
      outletLabel: "电源插座",
      lightingLabel: "光线条件",
      outletYes: "有插座",
      outletNo: "无插座",
      userAddedBadge: "我添加的",
      btnShare: "分享",
      btnDelete: "删除",
      confirmDelete: "确定要删除这个自己添加的角落吗？",

      activity_study: "自习",
      activity_zoneout: "发呆",
      activity_photo: "拍照",
      activity_chat: "轻声聊天",
      time_morning: "早上",
      time_afternoon: "下午",
      time_evening: "傍晚",
      time_night: "晚上",

      recommendTitle: "现在最适合去的 3 个角落",
      recommendMetaPrefix: "根据当前本地时间 ",
      recommendMetaMiddle: "（",
      recommendMetaSuffix: "）为你匹配",
      btnCloseRecommend: "收起推荐",
      reasonTimeMatch: "契合当前时段",
      reasonHighQuiet: "安静度高",
      reasonHasOutlet: "有电源插座",
      reasonGreatLight: "光线舒适出片",
      reasonFallback: "全天表现均衡",

      emptyTitle: "没有找到符合条件的角落",
      emptyDesc: "可以放宽筛选条件，或者把你私藏的校园角落记录进来。",
      emptyReset: "查看全部角落",

      addModalTitle: "添加我的安静角落",
      fieldName: "角落名称 *",
      fieldNamePlaceholder: "例如：主楼四层西侧露台",
      fieldLocation: "大致位置 *",
      fieldLocationPlaceholder: "例如：教学楼西侧楼梯旁 · 靠窗长凳",
      fieldQuietness: "安静程度（1–5）*",
      fieldActivities: "适合做什么（可多选）*",
      fieldBestTimes: "最佳时间段（可多选）*",
      fieldOutlet: "有没有插座 *",
      fieldLighting: "光线怎么样 *",
      fieldLightingPlaceholder: "例如：下午斜阳柔和，不刺眼",
      fieldTip: "补充贴士（选填）",
      fieldTipPlaceholder: "例如：避开下课十分钟，靠墙有两个插座",
      btnCancel: "取消",
      btnSaveCorner: "保存角落",
      errRequired: "请完整填写名称、位置和光线条件。",
      errActivities: "请至少选择一项适合做的事情。",
      errTimes: "请至少选择一个最佳时间段。",
      toastAdded: "已保存到你的浏览器本地列表",
      toastDeleted: "已删除该角落",

      shareModalTitle: "分享这个安静角落",
      btnDownloadCard: "下载分享卡片 (PNG)",
      btnCopyText: "复制文字介绍",
      toastCopied: "介绍文字已复制，可直接发给同学",
      toastDownloaded: "分享卡片已开始下载",
      shareFooter: "Quiet Corners · 校园安静角落",

      footerLeft: "Quiet Corners · 纯本地静态网页，数据仅保存在你的浏览器中",
      footerRight: "Cosmo Hacks 2026 · Tech for Student & Community Life"
    },
    en: {
      brandName: "Quiet Corners",
      heroEyebrow: "Campus Quiet Spots · Discover & Share",
      heroTitle: "Find a quiet corner that fits right now",
      heroSubtitle:
        "No more relying on word of mouth. Log and browse peaceful campus spots for studying, zoning out, or photography—organized by lighting, outlets, and time of day.",
      btnRecommendNow: "Recommend Now",
      btnAddCorner: "+ Add Corner",
      langToggle: "中文",
      langToggleAria: "Switch to Chinese",
      themeLight: "Light",
      themeDark: "Dark",
      themeToggleAria: "Toggle dark mode",

      filterActivity: "Best for",
      filterQuietness: "Quietness",
      filterTime: "Best time",
      filterOutlet: "Power outlets",
      filterAll: "All",
      quietnessAny: "Any level",
      quietness3Plus: "3+ (Calm)",
      quietness4Plus: "4+ (Very quiet)",
      quietness5Only: "5 (Whisper-quiet)",
      outletAny: "Any",
      outletOnlyYes: "Outlets available",
      outletOnlyNo: "No outlets / Outdoors",
      btnResetFilters: "Reset filters",

      wallCountPrefix: "Showing ",
      wallCountSuffix: " quiet corners",
      quietnessLabel: "Quietness",
      bestTimeLabel: "Best time",
      outletLabel: "Power outlets",
      lightingLabel: "Lighting",
      outletYes: "Available",
      outletNo: "None",
      userAddedBadge: "Added by me",
      btnShare: "Share",
      btnDelete: "Delete",
      confirmDelete: "Delete this corner you added?",

      activity_study: "Study",
      activity_zoneout: "Zone out",
      activity_photo: "Photography",
      activity_chat: "Quiet chat",
      time_morning: "Morning",
      time_afternoon: "Afternoon",
      time_evening: "Evening",
      time_night: "Night",

      recommendTitle: "Top 3 quiet corners for right now",
      recommendMetaPrefix: "Matched to your local time ",
      recommendMetaMiddle: " (",
      recommendMetaSuffix: ")",
      btnCloseRecommend: "Hide",
      reasonTimeMatch: "Ideal for this hour",
      reasonHighQuiet: "High quietness",
      reasonHasOutlet: "Power outlets available",
      reasonGreatLight: "Great lighting",
      reasonFallback: "Well-balanced spot",

      emptyTitle: "No corners match these filters",
      emptyDesc: "Try relaxing a filter, or add your own favorite campus spot.",
      emptyReset: "Show all corners",

      addModalTitle: "Add My Quiet Corner",
      fieldName: "Corner name *",
      fieldNamePlaceholder: "e.g. Science Building 4F West Terrace",
      fieldLocation: "General location *",
      fieldLocationPlaceholder: "e.g. Beside west stairwell · Window bench",
      fieldQuietness: "Quietness level (1–5) *",
      fieldActivities: "Best for (select one or more) *",
      fieldBestTimes: "Best time of day (select one or more) *",
      fieldOutlet: "Power outlets *",
      fieldLighting: "Lighting *",
      fieldLightingPlaceholder: "e.g. Soft afternoon side-light, no glare",
      fieldTip: "Optional tip",
      fieldTipPlaceholder: "e.g. Quietest between classes; two outlets by the wall",
      btnCancel: "Cancel",
      btnSaveCorner: "Save Corner",
      errRequired: "Please fill in the name, location, and lighting.",
      errActivities: "Please select at least one activity.",
      errTimes: "Please select at least one best time slot.",
      toastAdded: "Saved locally in your browser",
      toastDeleted: "Corner removed",

      shareModalTitle: "Share This Quiet Corner",
      btnDownloadCard: "Download Card (PNG)",
      btnCopyText: "Copy Text Summary",
      toastCopied: "Summary copied—ready to paste to friends",
      toastDownloaded: "Share card PNG downloaded",
      shareFooter: "Quiet Corners · Campus Quiet Spots",

      footerLeft: "Quiet Corners · 100% client-side, saved locally in your browser",
      footerRight: "Cosmo Hacks 2026 · Tech for Student & Community Life"
    }
  };

  function getSavedLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") {
        return saved;
      }
    } catch (e) {
      // Ignore storage access errors
    }
    var navLang = (navigator.language || "zh").toLowerCase();
    return navLang.indexOf("zh") === 0 ? "zh" : "en";
  }

  var currentLang = getSavedLang();

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    if (lang !== "zh" && lang !== "en") return;
    currentLang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignore storage access errors
    }
  }

  function t(key) {
    var table = DICTIONARY[currentLang] || DICTIONARY.zh;
    return table[key] !== undefined ? table[key] : key;
  }

  function pickText(field) {
    if (typeof field === "string") return field;
    if (field && typeof field === "object") {
      return field[currentLang] || field.zh || field.en || "";
    }
    return "";
  }

  global.QuietI18n = {
    getLang: getLang,
    setLang: setLang,
    t: t,
    pickText: pickText
  };
})(window);
