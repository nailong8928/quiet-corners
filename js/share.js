/* ==========================================================================
   Quiet Corners — Canvas Share Card Generator & Text Summary Exporter
   100% client-side, zero cross-origin resources (works via file:// too)
   ========================================================================== */

(function (global) {
  "use strict";

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth, maxLines) {
    if (!text) return [];
    var chars = Array.from(String(text));
    var lines = [];
    var current = "";

    for (var i = 0; i < chars.length; i++) {
      var ch = chars[i];
      if (ch === "\n") {
        lines.push(current);
        current = "";
        continue;
      }
      var test = current + ch;
      if (ctx.measureText(test).width > maxWidth && current.length > 0) {
        // Avoid splitting inside English words if a space exists
        var lastSpace = current.lastIndexOf(" ");
        if (lastSpace > 0 && /[A-Za-z0-9]/.test(ch)) {
          lines.push(current.slice(0, lastSpace));
          current = current.slice(lastSpace + 1) + ch;
        } else {
          lines.push(current);
          current = ch;
        }
      } else {
        current = test;
      }
    }
    if (current) lines.push(current);

    if (maxLines && lines.length > maxLines) {
      var trimmed = lines.slice(0, maxLines);
      trimmed[maxLines - 1] = trimmed[maxLines - 1].replace(/.{1,2}$/, "…");
      return trimmed;
    }
    return lines;
  }

  function renderShareCard(canvas, corner) {
    var i18n = global.QuietI18n;
    var ctx = canvas.getContext("2d");
    var W = 900;
    var H = 1120;
    canvas.width = W;
    canvas.height = H;

    var fontStack =
      '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';

    // Outer serene off-white background
    ctx.fillStyle = "#F6F5F0";
    ctx.fillRect(0, 0, W, H);

    // Subtle soft sage decorative wash at top
    ctx.fillStyle = "#EAF0E8";
    ctx.fillRect(0, 0, W, 240);

    // Main rounded card
    var cardX = 56;
    var cardY = 64;
    var cardW = W - 112;
    var cardH = H - 156;
    ctx.save();
    ctx.shadowColor = "rgba(34, 39, 35, 0.08)";
    ctx.shadowBlur = 28;
    ctx.shadowOffsetY = 10;
    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.restore();

    drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 28);
    ctx.strokeStyle = "#E4E2DA";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner padding cursor
    var px = cardX + 54;
    var maxW = cardW - 108;
    var y = cardY + 62;

    // Eyebrow brand row
    ctx.fillStyle = "#4A6B54";
    drawRoundedRect(ctx, px, y - 22, 28, 28, 8);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(px + 14, y - 8, 6, 0, Math.PI * 2);
    ctx.fillStyle = "#EAF0E8";
    ctx.fill();

    ctx.fillStyle = "#4A6B54";
    ctx.font = "600 22px " + fontStack;
    ctx.fillText("QUIET CORNERS", px + 40, y);

    // Quietness pill on right
    var score = Number(corner.quietness) || 3;
    var badgeW = 186;
    var badgeH = 40;
    var badgeX = cardX + cardW - 54 - badgeW;
    var badgeY = y - 28;
    drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 20);
    ctx.fillStyle = "#EDF2EC";
    ctx.fill();

    for (var d = 0; d < 5; d++) {
      ctx.beginPath();
      ctx.arc(badgeX + 26 + d * 18, badgeY + 20, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = d < score ? "#4A6B54" : "#D4DBD1";
      ctx.fill();
    }
    ctx.fillStyle = "#2F4B38";
    ctx.font = "600 20px " + fontStack;
    ctx.fillText(score + "/5", badgeX + 132, badgeY + 27);

    // Title
    y += 74;
    ctx.fillStyle = "#222723";
    ctx.font = "700 40px " + fontStack;
    var titleLines = wrapLines(ctx, i18n.pickText(corner.name), maxW, 2);
    titleLines.forEach(function (line) {
      ctx.fillText(line, px, y);
      y += 52;
    });

    // Location
    y += 4;
    ctx.fillStyle = "#6F7871";
    ctx.font = "400 24px " + fontStack;
    var locLines = wrapLines(ctx, i18n.pickText(corner.location), maxW, 2);
    locLines.forEach(function (line) {
      ctx.fillText(line, px, y);
      y += 34;
    });

    // Activity Pills
    y += 18;
    var pillX = px;
    ctx.font = "500 22px " + fontStack;
    (corner.activities || []).forEach(function (act) {
      var label = i18n.t("activity_" + act);
      var tw = ctx.measureText(label).width;
      var pw = tw + 36;
      if (pillX + pw > px + maxW) {
        pillX = px;
        y += 48;
      }
      drawRoundedRect(ctx, pillX, y - 26, pw, 38, 19);
      ctx.fillStyle = "#F1F3EE";
      ctx.fill();
      ctx.fillStyle = "#48544B";
      ctx.fillText(label, pillX + 18, y);
      pillX += pw + 12;
    });

    // Divider
    y += 40;
    ctx.beginPath();
    ctx.moveTo(px, y);
    ctx.lineTo(px + maxW, y);
    ctx.strokeStyle = "#E7E5DD";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Info rows
    y += 50;
    var timeText = (corner.bestTimes || [])
      .map(function (slot) {
        return i18n.t("time_" + slot);
      })
      .join(" / ");
    var outletText = corner.hasOutlet ? i18n.t("outletYes") : i18n.t("outletNo");
    var lightText = i18n.pickText(corner.lighting);

    var rows = [
      { label: i18n.t("bestTimeLabel"), value: timeText },
      { label: i18n.t("outletLabel"), value: outletText },
      { label: i18n.t("lightingLabel"), value: lightText }
    ];

    rows.forEach(function (row) {
      ctx.fillStyle = "#7C857E";
      ctx.font = "500 23px " + fontStack;
      ctx.fillText(row.label, px, y);

      ctx.fillStyle = "#222723";
      ctx.font = "500 24px " + fontStack;
      var valLines = wrapLines(ctx, row.value, maxW - 180, 2);
      valLines.forEach(function (vl, idx) {
        ctx.fillText(vl, px + 180, y + idx * 34);
      });
      y += Math.max(1, valLines.length) * 34 + 24;
    });

    // Tip box
    var tipText = i18n.pickText(corner.tip);
    if (tipText) {
      y += 12;
      ctx.font = "400 23px " + fontStack;
      var tipLines = wrapLines(ctx, tipText, maxW - 48, 4);
      var boxH = tipLines.length * 35 + 42;
      var maxBoxBottom = cardY + cardH - 42;
      if (y + boxH <= maxBoxBottom) {
        drawRoundedRect(ctx, px, y, maxW, boxH, 16);
        ctx.fillStyle = "#EDF2EC";
        ctx.fill();
        ctx.fillStyle = "#3E4B41";
        tipLines.forEach(function (tl, idx) {
          ctx.fillText(tl, px + 24, y + 38 + idx * 35);
        });
      }
    }

    // Bottom footer outside card
    ctx.fillStyle = "#7C857E";
    ctx.font = "500 21px " + fontStack;
    ctx.textAlign = "center";
    ctx.fillText(i18n.t("shareFooter"), W / 2, H - 38);
    ctx.textAlign = "start";
  }

  function buildShareText(corner) {
    var i18n = global.QuietI18n;
    var name = i18n.pickText(corner.name);
    var loc = i18n.pickText(corner.location);
    var acts = (corner.activities || [])
      .map(function (a) {
        return i18n.t("activity_" + a);
      })
      .join(" / ");
    var times = (corner.bestTimes || [])
      .map(function (slot) {
        return i18n.t("time_" + slot);
      })
      .join(" / ");
    var outlet = corner.hasOutlet ? i18n.t("outletYes") : i18n.t("outletNo");
    var lighting = i18n.pickText(corner.lighting);
    var tip = i18n.pickText(corner.tip);

    var lines = [
      "【Quiet Corners】" + name,
      loc,
      i18n.t("quietnessLabel") + ": " + corner.quietness + "/5",
      i18n.t("filterActivity") + ": " + acts,
      i18n.t("bestTimeLabel") + ": " + times,
      i18n.t("outletLabel") + ": " + outlet,
      i18n.t("lightingLabel") + ": " + lighting
    ];
    if (tip) {
      lines.push("— " + tip);
    }
    return lines.join("\n");
  }

  function downloadCanvasPng(canvas, corner) {
    var i18n = global.QuietI18n;
    var rawName = i18n.pickText(corner.name) || "quiet-corner";
    var safeName = rawName
      .replace(/[\\/:*?"<>|]/g, "")
      .replace(/\s+/g, "-")
      .slice(0, 32);
    var link = document.createElement("a");
    link.download = "quiet-corner-" + (safeName || "card") + ".png";
    link.href = canvas.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () {
        return fallbackCopy(text);
      });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {
      // Ignore fallback errors
    }
    document.body.removeChild(ta);
  }

  global.QuietShare = {
    renderShareCard: renderShareCard,
    buildShareText: buildShareText,
    downloadCanvasPng: downloadCanvasPng,
    copyTextToClipboard: copyTextToClipboard
  };
})(window);
