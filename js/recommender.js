/* ==========================================================================
   Quiet Corners — Time-Aware "Recommend Now" Engine
   ========================================================================== */

(function (global) {
  "use strict";

  var ADJACENT_SLOTS = {
    morning: ["afternoon"],
    afternoon: ["morning", "evening"],
    evening: ["afternoon", "night"],
    night: ["evening", "morning"]
  };

  function getTimeSlotForHour(hour) {
    if (hour >= 6 && hour < 12) return "morning";
    if (hour >= 12 && hour < 17) return "afternoon";
    if (hour >= 17 && hour < 20) return "evening";
    return "night";
  }

  function formatHourMinute(dateObj, overrideHour) {
    if (typeof overrideHour === "number" && overrideHour >= 0 && overrideHour <= 23) {
      return (overrideHour < 10 ? "0" : "") + overrideHour + ":00";
    }
    var h = dateObj.getHours();
    var m = dateObj.getMinutes();
    return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
  }

  function scoreCorner(corner, slot) {
    var score = 0;
    var reasons = [];
    var times = corner.bestTimes || [];
    var acts = corner.activities || [];

    if (times.indexOf(slot) !== -1) {
      score += 50;
      reasons.push("reasonTimeMatch");
    } else {
      var adj = ADJACENT_SLOTS[slot] || [];
      var hasAdj = adj.some(function (a) {
        return times.indexOf(a) !== -1;
      });
      if (hasAdj) {
        score += 18;
      }
    }

    var quietness = Number(corner.quietness) || 3;
    score += quietness * 6;
    if (quietness >= 4) {
      reasons.push("reasonHighQuiet");
    }

    // Contextual weighting by time of day
    if (slot === "morning" || slot === "night") {
      if (acts.indexOf("study") !== -1) score += 6;
      if (corner.hasOutlet) {
        score += 6;
        reasons.push("reasonHasOutlet");
      }
    } else if (slot === "evening") {
      if (acts.indexOf("photo") !== -1 || acts.indexOf("zoneout") !== -1) {
        score += 10;
        reasons.push("reasonGreatLight");
      }
    } else if (slot === "afternoon") {
      if (corner.hasOutlet) {
        score += 4;
        reasons.push("reasonHasOutlet");
      }
      if (acts.indexOf("photo") !== -1) {
        score += 4;
        reasons.push("reasonGreatLight");
      }
    }

    if (reasons.length === 0) {
      reasons.push("reasonFallback");
    }

    return {
      corner: corner,
      score: score,
      reasonKeys: reasons.slice(0, 2)
    };
  }

  function recommendNow(corners, overrideHour) {
    var now = new Date();
    var hour =
      typeof overrideHour === "number" && overrideHour >= 0 && overrideHour <= 23
        ? overrideHour
        : now.getHours();
    var slot = getTimeSlotForHour(hour);
    var timeLabel = formatHourMinute(now, overrideHour);

    var ranked = corners
      .map(function (c) {
        return scoreCorner(c, slot);
      })
      .sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return (b.corner.quietness || 0) - (a.corner.quietness || 0);
      });

    return {
      slot: slot,
      hour: hour,
      timeLabel: timeLabel,
      items: ranked.slice(0, 3)
    };
  }

  global.QuietRecommender = {
    getTimeSlotForHour: getTimeSlotForHour,
    recommendNow: recommendNow
  };
})(window);
