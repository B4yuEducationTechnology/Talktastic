/**
 * TalkTastic 1920x1080 Theme Card PNG Exporter
 * Faithfully recreates the official Speaking English Community x TalkTastic Theme Card
 * layout and safely handles file:// Canvas security fallback so PNG export always works.
 */
(function () {
  "use strict";

  var imageCache = {};

  function loadImage(src) {
    if (imageCache[src]) {
      return imageCache[src];
    }
    imageCache[src] = new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        resolve(img);
      };
      img.onerror = function () {
        resolve(null);
      };
      img.src = src;
    });
    return imageCache[src];
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || "").split(/\s+/);
    var lines = [];
    var current = "";
    for (var i = 0; i < words.length; i++) {
      var word = words[i];
      var candidate = current ? current + " " + word : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawVectorSecBadge(ctx, x, y, w, h) {
    ctx.save();
    roundRectPath(ctx, x, y, w, h, 26);
    ctx.fillStyle = "#FFFFFF";
    ctx.shadowColor = "rgba(138, 13, 39, 0.10)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fill();
    ctx.restore();

    // Stylized Speaking English Community ribbon mark
    ctx.save();
    ctx.translate(x + 42, y + 32);
    ctx.fillStyle = "#DC144C";
    ctx.beginPath();
    ctx.moveTo(22, 0);
    ctx.lineTo(54, 0);
    ctx.lineTo(12, 42);
    ctx.lineTo(0, 28);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(48, 14);
    ctx.lineTo(62, 28);
    ctx.lineTo(36, 54);
    ctx.lineTo(8, 54);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#F59E0B";
    ctx.beginPath();
    ctx.moveTo(46, 40);
    ctx.lineTo(58, 54);
    ctx.lineTo(38, 54);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = "#0F172A";
    ctx.font = "800 22px 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
    ctx.textBaseline = "top";
    ctx.fillText("Speaking", x + 120, y + 22);
    ctx.fillText("English", x + 120, y + 48);
    ctx.fillText("Community", x + 120, y + 74);
    ctx.restore();
  }

  function drawVectorTalkTasticMark(ctx, cx, cy, r) {
    ctx.save();
    // Outer pink/crimson arcs
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, Math.PI / 2);
    ctx.lineWidth = 22;
    ctx.strokeStyle = "#F4638E";
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r - 18, 0, Math.PI * 2);
    ctx.fillStyle = "#DC144C";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, r - 30, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();

    ctx.fillStyle = "#111827";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "800 26px 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
    ctx.fillText("Talk", cx - 10, cy - 14);
    ctx.fillText("TAST!C", cx, cy + 16);
    ctx.restore();
  }

  function drawDotGrid(ctx, startX, startY, cols, rows, gap, radius, color) {
    ctx.save();
    ctx.fillStyle = color;
    for (var row = 0; row < rows; row++) {
      for (var col = 0; col < cols; col++) {
        ctx.beginPath();
        ctx.arc(startX + col * gap, startY + row * gap, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function renderCore(ctx, topic, options, secImg, ttImg) {
    var W = 1920;
    var H = 1080;
    var questions = (options && options.questions) || topic.questions || [];
    questions = questions.slice(0, 5);

    ctx.clearRect(0, 0, W, H);

    // 1. Background left-to-right blush gradient
    var bgGrad = ctx.createLinearGradient(0, 0, W, 0);
    bgGrad.addColorStop(0, "#FFF5F7");
    bgGrad.addColorStop(0.55, "#FFD2DF");
    bgGrad.addColorStop(1, "#F98CA9");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 2. Dot grid matrices (top-right rose dots, bottom-left warm slate dots)
    drawDotGrid(ctx, 1140, 28, 17, 17, 46, 4.5, "rgba(216, 27, 96, 0.28)");
    drawDotGrid(ctx, 24, 780, 9, 7, 44, 4, "rgba(100, 116, 139, 0.28)");

    // Bottom-right white quarter-circle accent
    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(W, H, 185, Math.PI, Math.PI * 1.5);
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3. Top-left Speaking English Community pill
    if (secImg) {
      ctx.save();
      roundRectPath(ctx, 0, 52, 370, 120, 28);
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "rgba(138, 13, 39, 0.08)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
      ctx.fill();
      ctx.restore();

      ctx.save();
      roundRectPath(ctx, 16, 56, 340, 112, 20);
      ctx.clip();
      ctx.drawImage(secImg, 24, 62, 320, 100);
      ctx.restore();
    } else {
      drawVectorSecBadge(ctx, 24, 52, 340, 120);
    }

    // 4. Top-center Theme Card trapezoid ribbon
    ctx.save();
    var ribbonGrad = ctx.createLinearGradient(540, 62, 1390, 62);
    ribbonGrad.addColorStop(0, "#E11D48");
    ribbonGrad.addColorStop(0.4, "#BE123C");
    ribbonGrad.addColorStop(1, "#7F0D24");
    ctx.fillStyle = ribbonGrad;
    ctx.beginPath();
    ctx.moveTo(575, 62);
    ctx.lineTo(1355, 62);
    ctx.lineTo(1385, 160);
    ctx.lineTo(545, 160);
    ctx.closePath();
    ctx.shadowColor = "rgba(127, 13, 36, 0.25)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fill();
    ctx.restore();

    // White hexagon badge inside left of ribbon
    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    var hx = 595;
    var hy = 111;
    var hr = 48;
    ctx.beginPath();
    for (var s = 0; s < 6; s++) {
      var ang = (Math.PI / 3) * s;
      var px = hx + hr * Math.cos(ang);
      var py = hy + hr * Math.sin(ang);
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Ribbon label text
    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "800 54px 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Theme Card " + (topic.cardNumber || "#"), 1005, 113);
    ctx.restore();

    // 5. Top-right TalkTastic logo
    if (ttImg) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(1712, 128, 86, 0, Math.PI * 2);
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "rgba(138, 13, 39, 0.14)";
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.arc(1712, 128, 82, 0, Math.PI * 2);
      ctx.clip();
      // Draw centered portion of the 16:9 webp logo
      ctx.drawImage(ttImg, 1554, 40, 316, 178);
      ctx.restore();
    } else {
      drawVectorTalkTasticMark(ctx, 1712, 128, 82);
    }

    // 6. Main Pink Card Panel
    var cardX = 148;
    var cardY = 258;
    var cardW = 1568;
    var cardH = 720;

    ctx.save();
    roundRectPath(ctx, cardX, cardY, cardW, cardH, 24);
    var cardGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY + cardH);
    cardGrad.addColorStop(0, "rgba(247, 154, 178, 0.92)");
    cardGrad.addColorStop(1, "rgba(242, 99, 139, 0.95)");
    ctx.fillStyle = cardGrad;
    ctx.shadowColor = "rgba(159, 18, 57, 0.18)";
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 14;
    ctx.fill();
    ctx.restore();

    // Subtle dot pattern overlay inside card right edge
    drawDotGrid(ctx, cardX + 1140, cardY + 42, 9, 14, 46, 3.5, "rgba(190, 18, 60, 0.14)");

    // 7. Right-side decorative illustration badge
    var emblemX = 1445;
    var emblemY = 620;
    ctx.save();
    ctx.beginPath();
    ctx.arc(emblemX, emblemY, 172, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(emblemX, emblemY, 142, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(216, 27, 96, 0.35)";
    ctx.lineWidth = 6;
    ctx.stroke();

    ctx.font = "155px 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(topic.icon || "💬", emblemX, emblemY + 8);
    ctx.restore();

    // 8. Topic Title (with soft drop shadow matching Theme Card PDF)
    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.shadowColor = "rgba(127, 13, 36, 0.35)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.font = "800 62px 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
    ctx.textBaseline = "top";
    var titleLines = wrapLines(ctx, topic.title || "Weekly Topic", 1040);
    var cursorY = cardY + 54;
    for (var t = 0; t < titleLines.length && t < 2; t++) {
      ctx.fillText(titleLines[t], cardX + 54, cursorY);
      cursorY += 72;
    }
    ctx.restore();

    // Level & category subtle pill next to or below title
    cursorY += 14;

    // 9. Bulleted Discussion Questions
    ctx.save();
    var qFontSize = questions.length >= 5 ? 33 : 37;
    var qLineH = questions.length >= 5 ? 46 : 52;
    ctx.font = "700 " + qFontSize + "px 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.shadowColor = "rgba(127, 13, 36, 0.28)";
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
    ctx.textBaseline = "top";

    var maxTextW = 1010;
    for (var q = 0; q < questions.length; q++) {
      if (cursorY > cardY + cardH - 95) break;
      // Bullet dot
      ctx.beginPath();
      ctx.arc(cardX + 70, cursorY + qFontSize * 0.52, 7.5, 0, Math.PI * 2);
      ctx.fill();

      var qLines = wrapLines(ctx, questions[q], maxTextW);
      for (var ql = 0; ql < qLines.length; ql++) {
        ctx.fillText(qLines[ql], cardX + 98, cursorY);
        cursorY += qLineH;
      }
      cursorY += questions.length >= 5 ? 12 : 18;
    }
    ctx.restore();

    // 10. Optional Special Guest badge (bottom-right of card)
    if (topic.specialGuest) {
      ctx.save();
      roundRectPath(ctx, 1315, 890, 360, 62, 31);
      ctx.fillStyle = "#FFFFFF";
      ctx.shadowColor = "rgba(127, 13, 36, 0.25)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.fillStyle = "#BE123C";
      ctx.font = "800 26px 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("Special guest: " + topic.specialGuest, 1495, 922);
      ctx.restore();
    }

    // 11. Subtle footer schedule stamp
    ctx.save();
    ctx.fillStyle = "rgba(127, 13, 36, 0.72)";
    ctx.font = "700 22px 'Plus Jakarta Sans', 'Segoe UI', Arial, sans-serif";
    ctx.textBaseline = "bottom";
    ctx.fillText(
      "Every Saturday · 20:15 – 21:15 WIB (GMT+7) · Google Meet · Speaking English Community",
      cardX + 12,
      H - 36
    );
    ctx.restore();
  }

  async function renderToCanvas(canvas, topic, options) {
    if (!canvas || !topic) return;
    canvas.width = 1920;
    canvas.height = 1080;
    var ctx = canvas.getContext("2d");

    var imgs = await Promise.all([
      loadImage("assets/sec-logo.webp"),
      loadImage("assets/talktastic-logo.webp")
    ]);
    renderCore(ctx, topic, options || {}, imgs[0], imgs[1]);
  }

  async function downloadPng(topic, options) {
    if (!topic) return false;
    var offscreen = document.createElement("canvas");
    await renderToCanvas(offscreen, topic, options);

    var dataUrl;
    try {
      dataUrl = offscreen.toDataURL("image/png");
    } catch (err) {
      // Fallback if opened via file:// and raster WebP images tainted the canvas
      var cleanCanvas = document.createElement("canvas");
      cleanCanvas.width = 1920;
      cleanCanvas.height = 1080;
      var cleanCtx = cleanCanvas.getContext("2d");
      renderCore(cleanCtx, topic, options || {}, null, null);
      dataUrl = cleanCanvas.toDataURL("image/png");
    }

    var safeSlug = (topic.id || "topic").replace(/[^a-z0-9-_]/gi, "-");
    var a = document.createElement("a");
    a.href = dataUrl;
    a.download = "TalkTastic-ThemeCard-" + safeSlug + ".png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return true;
  }

  window.TalkTasticCardExporter = {
    renderToCanvas: renderToCanvas,
    downloadPng: downloadPng
  };
})();
