(() => {
  const WITHDRAWN = {
    "04-geometry-and-bevels/single-and-double-bevels": {
      remove: ["FIG-BEV-CROSS-SECTION"],
      placeholder: {
        id: "VIS-BEV-01",
        title: "Single vs Double Bevel Cross-Section",
        note: "Awaiting a verified source or corrected technical drawing. The previous generated diagram was withdrawn after review because the two cross-sections used inconsistent orientation.",
        insertAfterLeadParagraphs: 2
      }
    },
    "05-knife-types/overview": {
      remove: ["FIG-KNIFE-MOTION"],
      placeholder: {
        id: "VIS-KNIFE-01",
        title: "Knife Profiles and Cutting Motions",
        note: "Awaiting a verified profile-and-motion graphic. The previous generated silhouette overview was withdrawn because several blade profiles were not reliable enough for a technical guide.",
        insertAfterLeadParagraphs: 2
      }
    },
    "10-sharpening/the-burr": {
      remove: ["FIG-BURR-CROSS-SECTION"],
      placeholder: {
        id: "VIS-BURR-01",
        title: "How a Burr Forms",
        note: "Awaiting a verified burr cross-section. The previous generated illustration was withdrawn after review because its pre-apex geometry could suggest an already-complete apex.",
        insertAfterLeadParagraphs: 2
      }
    }
  };

  function pageKey() {
    const parts = location.pathname.split("/").filter(Boolean);
    const repo = parts.indexOf("xinzuo-kung-fu");
    if (repo < 0) return "";
    const relative = parts.slice(repo + 2).join("/");
    return relative || "index";
  }

  function makePlaceholder(item) {
    const figure = document.createElement("figure");
    figure.className = "kb-image-placeholder-wrap kb-review-withdrawn-placeholder";
    figure.dataset.placeholderId = item.id;

    const box = document.createElement("div");
    box.className = "kb-image-placeholder";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", `Image placeholder: ${item.title}`);

    const label = document.createElement("div");
    label.className = "kb-image-placeholder__label";
    label.textContent = "IMAGE PLACEHOLDER";

    const title = document.createElement("div");
    title.className = "kb-image-placeholder__title";
    title.textContent = item.title;

    const note = document.createElement("div");
    note.className = "kb-image-placeholder__note";
    note.textContent = item.note;

    const caption = document.createElement("figcaption");
    caption.textContent = `${item.id} - previous generated visual withdrawn pending a verified replacement.`;

    box.append(label, title, note);
    figure.append(box, caption);
    return figure;
  }

  function insertAfterLead(article, placeholder, paragraphCount) {
    const h1 = article.querySelector("h1");
    if (!h1) return;
    const paragraphs = [];
    let node = h1.nextElementSibling;
    while (node && paragraphs.length < paragraphCount) {
      if (node.tagName === "P" || node.tagName === "BLOCKQUOTE") paragraphs.push(node);
      node = node.nextElementSibling;
    }
    const anchor = paragraphs.at(-1) || h1;
    anchor.insertAdjacentElement("afterend", placeholder);
  }

  function withdrawGeneratedFigures(article, key) {
    const plan = WITHDRAWN[key];
    if (!plan) return;

    plan.remove.forEach((id) => {
      article.querySelectorAll(`[data-visual-id="${id}"]`).forEach((figure) => figure.remove());
    });

    // Editorial production notes are English-only.
    if (!/^en\b/i.test(document.documentElement.lang)) return;
    const item = plan.placeholder;
    if (!article.querySelector(`[data-placeholder-id="${item.id}"]`)) {
      insertAfterLead(article, makePlaceholder(item), item.insertAfterLeadParagraphs || 1);
    }
  }

  // The chapter owns the numbered legend. Never replace its translated figcaption.
  const bevelNotes = {
    en: "These examples show how the blade narrows towards the edge. The angles are schematic and cannot be compared to scale. In profile 7, the hollow on the back of the blade (urasuki) is exaggerated for clarity. On a real knife it is usually very shallow and can be almost imperceptible.",
    it: "I sette profili mostrano come si assottiglia la lama verso il filo. Gli angoli sono schematici e non sono disegnati nella stessa scala. Nel profilo 7 la concavità sul retro della lama (urasuki) è accentuata per renderla visibile. Su un coltello reale è di solito molto lieve, talvolta quasi impercettibile.",
    fr: "Ces sept profils montrent comment la lame s’amincit vers le fil. Les angles ne sont pas représentés à la même échelle. Sur le profil 7, le creux au dos de la lame (urasuki) est accentué pour le rendre visible. Sur un véritable couteau, il est généralement très peu profond, parfois presque imperceptible.",
    nl: "De zeven profielen laten zien hoe het lemmet dunner wordt naar de snede toe. De hoeken zijn niet op dezelfde schaal getekend. Bij profiel 7 is de uitholling aan de achterzijde van het lemmet (urasuki) overdreven weergegeven om haar zichtbaar te maken. Bij een echt mes is die meestal zo ondiep dat ze nauwelijks opvalt.",
    zh: "这七种截面示意图展示了刀身向刃口逐渐变薄的不同方式。图中的刃角未按同一比例绘制。为便于观察，图 7 特意夸大了刀身背面的凹陷（urasuki）。实际刀具上的凹陷通常很浅，有时几乎看不出来。"
  };

  function correctBevelFamilies(article) {
    const figure = article.querySelector('[data-visual-id="VIS-BEV-02"]');
    const language = document.documentElement.lang.toLowerCase().split(/[-_]/)[0];
    const text = bevelNotes[language];
    if (!figure || !text) return;
    let note = figure.querySelector(".kb-learning-figure__note");
    if (!note) {
      note = document.createElement("div");
      note.className = "kb-learning-figure__note";
      figure.append(note);
    }
    note.textContent = text;
  }

  function correctAsianHandleCallouts(article) {
    const figure = article.querySelector('[data-visual-id="VIS-ANATOMY-ASIAN-01"]');
    if (!figure) return;

    const image = figure.querySelector("img");
    const sourcePath = decodeURIComponent(image?.getAttribute("src") || "");
    if (!sourcePath.endsWith("PM8O Schematics.png")) return;

    const groups = figure.querySelectorAll("svg g");
    const lines = groups[0] ? [...groups[0].querySelectorAll("line")] : [];
    const circles = groups[1] ? [...groups[1].querySelectorAll("circle")] : [];
    if (lines.length < 11 || circles.length < 11) return;

    // Keep the labels where they are, but make the two technical targets
    // unambiguous: Bevel points to the ground band above the edge, while
    // Cutting edge points to the terminal cutting line itself.
    lines[6].setAttribute("x2", "70");
    lines[6].setAttribute("y2", "47.5");
    circles[6].setAttribute("cx", "70");
    circles[6].setAttribute("cy", "47.5");

    lines[7].setAttribute("x2", "80");
    lines[7].setAttribute("y2", "43.3");
    circles[7].setAttribute("cx", "80");
    circles[7].setAttribute("cy", "43.3");
  }

  function correctAsianHandle(article) {
    const figure = article.querySelector('[data-visual-id="VIS-ANATOMY-ASIAN-01"]');
    if (!figure || figure.dataset.numberedReplacement === "true") return;

    const image = figure.querySelector("img");
    const frame = image?.parentElement;
    if (!image || !frame) return;

    // PM8O Schematics is the approved source image for this figure. Keep the
    // translatable HTML/SVG callouts from the source instead of replacing them
    // with the legacy numbered diagram.
    const sourcePath = decodeURIComponent(image.getAttribute("src") || "");
    if (sourcePath.endsWith("PM8O Schematics.png")) return;

    // Preserve the translated terms already present in the source figure before
    // removing the old callout overlay. Their order is stable across translations.
    const oldLabels = [...frame.querySelectorAll(":scope > span")].map((node) => node.textContent.trim());
    if (oldLabels.length < 11) return;

    const numberedLabels = [
      oldLabels[10],
      oldLabels[9],
      oldLabels[8],
      oldLabels[7],
      oldLabels[5],
      oldLabels[4],
      oldLabels[1],
      oldLabels[4],
      oldLabels[1],
      oldLabels[3]
    ];

    image.src = image.src.replace(/asian-handle-exploded\.jpg(?:\?.*)?$/, "../../diagrams/asian-handle-numbered.jpg");
    image.alt = numberedLabels.map((label, index) => `${index + 1}: ${label}`).join("; ");

    frame.querySelector("svg")?.remove();
    frame.querySelectorAll(":scope > span").forEach((node) => node.remove());
    frame.style.position = "static";
    frame.style.overflow = "visible";

    const legend = document.createElement("ol");
    legend.className = "kb-numbered-legend";
    legend.style.margin = ".7rem 0 .2rem 1.4rem";
    legend.style.columns = "2";
    legend.style.columnGap = "2rem";
    numberedLabels.forEach((label) => {
      const item = document.createElement("li");
      item.textContent = label;
      item.style.breakInside = "avoid";
      legend.append(item);
    });
    frame.insertAdjacentElement("afterend", legend);

    // Keep the localized description alongside the numbered key.
    figure.dataset.numberedReplacement = "true";
  }

  function correctStraightParingImage(article) {
    article.querySelectorAll('img[src*="knife-shapes/paring-straight.jpg"]').forEach((image) => {
      image.src = image.src.replace(/paring-straight\.jpg(?:\?.*)?$/, "B30R-SG.jpg");

    });
  }

  function removeBunkaPackageOpening(article) {
    const headings = [...article.querySelectorAll("h2")];
    const bunkaHeading = headings[3];
    if (!bunkaHeading) return;

    let node = bunkaHeading.nextElementSibling;
    while (node && node.tagName !== "H2" && node.tagName !== "H1") {
      if (node.tagName === "UL") {
        const items = [...node.querySelectorAll(":scope > li")];
        if (items.length >= 6) items[3].remove();
        return;
      }
      node = node.nextElementSibling;
    }
  }

  function renderCorrections() {
    const article = document.querySelector("article.md-content__inner");
    if (!article) return;

    const key = pageKey();
    withdrawGeneratedFigures(article, key);
    correctAsianHandleCallouts(article);
    correctAsianHandle(article);

    correctBevelFamilies(article);
    if (!/^en\b/i.test(document.documentElement.lang)) {
      // The adjacent caption already describes these photos in the reader's language.
      article.querySelectorAll(".kb-profile-visual figure img").forEach(image => {
        if (image.closest("figure").querySelector("figcaption")) image.alt = "";
      });
      article.querySelectorAll(".kb-image-placeholder").forEach(box => {
        const title = box.querySelector(".kb-image-placeholder__title");
        if (title) box.setAttribute("aria-label", title.textContent.trim());
      });
    }
    if (key === "05-knife-types/overview") {
      correctStraightParingImage(article);
      removeBunkaPackageOpening(article);
    }
  }

  document.addEventListener("DOMContentLoaded", renderCorrections);
  if (window.document$?.subscribe) window.document$.subscribe(renderCorrections);
})();
