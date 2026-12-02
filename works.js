// =========================
// MY_WORKS.EXE
// =========================

(() => {
  // PROJECT COLLECTION

  const projects = [
    {
      name: "Strengths Map",
      description: "Connecting the pieces of myself",
      files: [
        {
          name: "Strengths Map.png",
          path: "strengths-map.png",
          type: "image",
          description: "Personal strengths diagram",
        },
      ],
    },

    {
      name: "My Career Goal",
      description: "Exploring my future career",
      files: [
        {
          name: "My Career Goal.pdf",
          path: "works/career-goal/career-goal.pdf",
          type: "pdf",
          description: "5 pages · Career exploration",
        },
      ],
    },

    {
      name: "Self-Development Plan 01",
      description: "Finding Balance",
      files: [
        {
          name: "Finding Balance.pdf",
          path: "works/development-plan-01/finding-balance.pdf",
          type: "pdf",
          description: "2 pages · Development plan",
        },
        {
          name: "Two-Week Tracker.pdf",
          path: "works/development-plan-01/tracker.pdf",
          type: "pdf",
          description: "2 pages · Progress tracker",
        },
      ],
    },

    {
      name: "Self-Development Plan 02",
      description: "Collaborating Owl",
      files: [
        {
          name: "Self-Development Journal.pdf",
          path: "works/development-plan-02/journal.pdf",
          type: "pdf",
          description: "6 pages · Journal and action plan",
        },
        {
          name: "Collaboration Poster.png",
          path: "works/development-plan-02/poster.png",
          type: "image",
          description: "Creative collaboration poster",
        },
      ],
    },

    {
      name: "Personal Branding Card",
      description: "Off to the next era",
      files: [
        {
          name: "Personal Branding Card.pdf",
          path: "works/branding/branding-card.pdf",
          type: "pdf",
          description: "1 page · AO3-inspired design",
        },
      ],
    },

    {
      name: "Creative Self-Introduction",
      description: "A philosophical introduction",
      files: [
        {
          name: "Self-Introduction.txt",
          path: "works/introduction/introduction.txt",
          type: "text",
          description: "Slogan, feedback and reflection",
        },
      ],
    },
  ];

  // HTML ELEMENTS

  const grid = document.querySelector("#works-grid");
  const back = document.querySelector("#works-back");
  const toggle = document.querySelector("#works-toggle");
  const address = document.querySelector("#works-address");
  const count = document.querySelector("#works-count");

  const viewer = document.querySelector("#works-viewer");
  const viewerTitle = document.querySelector("#works-viewer-title");
  const viewerContent = document.querySelector("#works-viewer-content");
  const viewerStatus = document.querySelector("#works-viewer-status");
  const filetype = document.querySelector("#works-filetype");
  const external = document.querySelector("#works-external");
  const close = document.querySelector("#works-close");

  if (
    !grid ||
    !back ||
    !toggle ||
    !address ||
    !count ||
    !viewer ||
    !viewerTitle ||
    !viewerContent ||
    !viewerStatus ||
    !filetype ||
    !external ||
    !close
  )
    return;

  let currentFolder = -1;
  let listView = false;
  let viewerRequest = 0;

  // =========================
  // GLOSSY FOLDER ICONS
  // =========================

  function folderIcon(index, multiple) {
    return `
      <svg class="works-folder-icon"
        viewBox="0 0 90 76"
        aria-hidden="true">

        <defs>
          <linearGradient
            id="works-gradient-${index}"
            x1="0%" y1="0%"
            x2="0%" y2="100%">

            <stop offset="0%"
              stop-color="#b8f5ff"/>

            <stop offset="40%"
              stop-color="#67b8e3"/>

            <stop offset="100%"
              stop-color="#214b94"/>

          </linearGradient>
        </defs>

        
<path
  d="M9 15 Q9 9 15 9 H33
     L43 20 H75 Q81 20 81 26
     L75 65 H15Z"
  fill="#326b9f"
  stroke="#b8f5ff"
/>


        <rect
          x="19" y="15"
          width="48" height="39"
          rx="3"
          fill="#cdeaff"
          stroke="#8bd6f6"
          transform="rotate(-5 43 35)"
        />

        ${
          multiple
            ? `
          <rect
            x="29" y="13"
            width="42" height="39"
            rx="3"
            fill="#e5f5ff"
            stroke="#8bd6f6"
            transform="rotate(8 43 35)"
          />
        `
            : ""
        }

        <path
          d="M10 29 H81 Q87 29 85 35
             L78 66 Q77 70 72 70
             H12 Q7 70 6 65
             L3 36 Q2 29 10 29Z"
          fill="url(#works-gradient-${index})"
          stroke="#b8f5ff"
          stroke-width="1.5"
        />

        <path
          d="M10 33 H79"
          stroke="white"
          opacity=".7"
        />

        <path
          class="works-folder-star"
          d="M45 38
             L49 46 L57 50
             L49 54 L45 62
             L41 54 L33 50
             L41 46Z"
          style="animation-delay:${index * -0.5}s"
        />

      </svg>
    `;
  }

  // =========================
  // DOCUMENT ICONS
  // =========================

  function documentIcon(type) {
    const label = type === "pdf" ? "PDF" : type === "image" ? "IMG" : "TXT";

    return `
      <svg class="works-document-icon"
        viewBox="0 0 60 76"
        aria-hidden="true">

        <path
          d="M7 3 H39 L54 18
             V70 Q54 73 50 73
             H7 Q3 73 3 69
             V7 Q3 3 7 3Z"
          fill="#cdeaff"
          stroke="#8bd6f6"
          stroke-width="1.5"
        />

        <path
          d="M39 3 V18 H54Z"
          fill="#67b8e3"
          stroke="#326b9f"
        />

        <g stroke="#6199c5" stroke-width="2">
          <path d="M12 26 H44"/>
          <path d="M12 32 H44"/>
          <path d="M12 38 H35"/>
        </g>

        <rect
          x="8" y="47"
          width="41" height="18"
          rx="3"
          fill="#214b79"
        />

        <text
          x="28.5" y="60"
          text-anchor="middle"
          fill="#d5faff"
          font-size="11"
          font-family="monospace">
          ${label}
        </text>

      </svg>
    `;
  }

  // =========================
  // CREATE CLICKABLE ITEMS
  // =========================

  function createItem(icon, name, meta, action) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "works-item";

    button.innerHTML = `
      ${icon}

      <span>
        <span class="works-item-label"></span>
        <span class="works-item-meta"></span>
      </span>
    `;

    button.querySelector(".works-item-label").textContent = name;

    button.querySelector(".works-item-meta").textContent = meta;

    button.addEventListener("click", action);

    return button;
  }

  // =========================
  // RENDER FILE EXPLORER
  // =========================

  function renderWorks() {
    grid.replaceChildren();

    grid.classList.toggle("is-list", listView || currentFolder !== -1);

    back.disabled = currentFolder === -1;
    toggle.disabled = currentFolder !== -1;

    toggle.textContent = listView ? "▦" : "☷";

    toggle.title = listView ? "Switch to grid view" : "Switch to list view";

    toggle.setAttribute("aria-label", toggle.title);

    // MAIN FOLDER COLLECTION

    if (currentFolder === -1) {
      address.textContent = "Portfolio / Best Works";

      const totalFiles = projects.reduce(
        (total, project) => total + project.files.length,
        0,
      );

      count.textContent =
        `${String(projects.length).padStart(2, "0")} FOLDERS · ` +
        `${String(totalFiles).padStart(2, "0")} FILES`;

      projects.forEach((project, index) => {
        const meta =
          `${project.files.length} ` +
          `${project.files.length === 1 ? "file" : "files"}`;

        const button = createItem(
          folderIcon(index, project.files.length > 1),
          project.name,
          meta,
          () => {
            currentFolder = index;
            renderWorks();
            grid.querySelector("button")?.focus();
          },
        );

        button.title = project.description;

        grid.appendChild(button);
      });
    } else {
      // INSIDE A PROJECT FOLDER

      const project = projects[currentFolder];

      address.textContent = `Portfolio / Best Works / ${project.name}`;

      count.textContent = `${String(project.files.length).padStart(2, "0")} FILE(S)`;

      project.files.forEach((file) => {
        const button = createItem(
          documentIcon(file.type),
          file.name,
          file.description,
          () => openWorksFile(file),
        );

        grid.appendChild(button);
      });
    }
  }

  // BACK BUTTON

  back.addEventListener("click", () => {
    const previous = currentFolder;

    currentFolder = -1;
    renderWorks();

    grid.children[previous]?.focus();
  });

  // GRID / LIST VIEW

  toggle.addEventListener("click", () => {
    listView = !listView;
    renderWorks();
  });

  // =========================
  // OPEN DOCUMENT
  // =========================

  async function openWorksFile(file) {
    const request = ++viewerRequest;

    viewerContent.replaceChildren();

    viewerTitle.textContent = file.name;

    viewerStatus.textContent = "★ OPENING DOCUMENT...";

    external.href = file.path;

    if (file.type === "pdf") {
      viewerTitle.textContent += " — Document Reader";

      filetype.textContent = "PDF DOCUMENT";
    } else if (file.type === "image") {
      viewerTitle.textContent += " — Image Viewer";

      filetype.textContent = "IMAGE FILE";
    } else {
      viewerTitle.textContent += " — Notepad";

      filetype.textContent = "UTF-8 · TEXT FILE";
    }

    if (!viewer.open) {
      viewer.showModal();
    }

    // PDF READER

    if (file.type === "pdf") {
      const pdf = document.createElement("iframe");

      pdf.className = "works-pdf";
      pdf.title = file.name;
      pdf.src = file.path;

      viewerContent.appendChild(pdf);

      viewerStatus.textContent = "★ PDF READER · USE OPEN ORIGINAL IF NEEDED";
    }

    // IMAGE VIEWER
    else if (file.type === "image") {
      const image = document.createElement("img");

      image.className = "works-preview-image";
      image.alt = file.name;

      image.addEventListener("load", () => {
        if (request !== viewerRequest) return;

        viewerStatus.textContent = `★ IMAGE LOADED · ${image.naturalWidth} × ${image.naturalHeight}`;
      });

      image.addEventListener("error", () => {
        if (request !== viewerRequest) return;

        showError(file);
      });

      viewerContent.appendChild(image);

      image.src = file.path;
    }

    // RETRO NOTEPAD
    else if (file.type === "text") {
      const loading = document.createElement("p");

      loading.className = "works-loading";
      loading.textContent = "Loading text document...";

      viewerContent.appendChild(loading);

      try {
        const response = await fetch(file.path);

        if (!response.ok) {
          throw new Error("File not found");
        }

        const text = await response.text();

        if (request !== viewerRequest || !viewer.open) return;

        const notepad = document.createElement("div");

        notepad.className = "works-notepad";

        const header = document.createElement("div");

        header.className = "works-notepad-header";

        header.textContent = "NOTEPAD.EXE · UTF-8 · READ ONLY";

        const content = document.createElement("pre");

        content.className = "works-notepad-text";
        content.textContent = text;

        notepad.append(header, content);

        viewerContent.replaceChildren(notepad);

        viewerStatus.textContent = "★ TEXT DOCUMENT LOADED";
      } catch (error) {
        if (request !== viewerRequest) return;

        showError(file);
      }
    }
  }

  // FILE LOADING ERROR

  function showError(file) {
    const message = document.createElement("p");

    message.className = "works-loading";

    message.textContent =
      `Unable to load ${file.name}. ` + `Check the file path: ${file.path}`;

    viewerContent.replaceChildren(message);

    viewerStatus.textContent = "✧ FILE NOT FOUND";
  }

  // =========================
  // CLOSE DOCUMENT VIEWER
  // =========================

  close.addEventListener("click", () => {
    viewer.close();
  });

  viewer.addEventListener("click", (event) => {
    if (event.target !== viewer) return;

    const rect = viewer.getBoundingClientRect();

    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;

    if (outside) {
      viewer.close();
    }
  });

  viewer.addEventListener("close", () => {
    viewerRequest++;
    viewerContent.replaceChildren();
  });

  // START MY_WORKS.EXE

  renderWorks();
})();
