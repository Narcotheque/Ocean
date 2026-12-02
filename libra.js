// =========================
// LIBRA.EXE
// =========================

const libraSkills = [
  {
    x: 218,
    y: 38,
    name: "Digital Art",
    type: "technical",
    star: "β Librae",
    description:
      "Expressing my imagination through illustrations, colors, and visual storytelling.",
  },
  {
    x: 320,
    y: 125,
    name: "HTML",
    type: "technical",
    star: "α Librae",
    description: "Building the structure of my little corner of the internet.",
  },
  {
    x: 137,
    y: 112,
    name: "CSS",
    type: "technical",
    star: "γ Librae",
    description:
      "Bringing websites to life through colors, layouts, and animations.",
  },
  {
    x: 280,
    y: 237,
    name: "Web Design",
    type: "technical",
    star: "σ Librae",
    description:
      "Combining creativity and technology to create personal digital experiences.",
  },
  {
    x: 112,
    y: 218,
    name: "Creative Writing",
    type: "technical",
    star: "υ Librae",
    description: "Turning thoughts, emotions, and imagined worlds into words.",
  },
  {
    x: 98,
    y: 270,
    name: "Creativity",
    type: "soft",
    star: "τ Librae",
    description:
      "Finding original ways to express ideas and approach problems.",
  },
  {
    x: 55,
    y: 65,
    name: "Imagination",
    type: "soft",
    star: "",
    description: "Exploring possibilities beyond what already exists.",
  },
  {
    x: 380,
    y: 55,
    name: "Curiosity",
    type: "soft",
    star: "",
    description: "Discovering new ideas and understanding how things work.",
  },
  {
    x: 383,
    y: 190,
    name: "Adaptability",
    type: "soft",
    star: "",
    description: "Learning to adjust when situations and plans change.",
  },
  {
    x: 205,
    y: 292,
    name: "Self-reflection",
    type: "soft",
    star: "",
    description: "Understanding my thoughts, experiences, and personal growth.",
  },
];

// Find HTML elements

const libraArchive = document.querySelector(".libra-archive");

const libraStars = document.querySelector("#libra-stars");

const libraDust = document.querySelector("#libra-dust");

const libraCategory = document.querySelector("#libra-category");

const libraSkill = document.querySelector("#libra-skill");

const libraDescription = document.querySelector("#libra-description");

const libraCount = document.querySelector("#libra-count");

const libraCompletion = document.querySelector("#libra-completion");

const libraInfo = document.querySelector(".libra-info");

// Store discovered stars

const discoveredStars = new Set();

// =========================
// GENERATE BACKGROUND STARS
// =========================

for (let i = 0; i < 95; i++) {
  const x = Math.random() * 440;
  const y = Math.random() * 330;

  const radius = 0.3 + Math.random() * 0.8;

  const delay = Math.random() * -4;

  libraDust.insertAdjacentHTML(
    "beforeend",
    `
    <circle
      class="libra-dust"
      cx="${x}"
      cy="${y}"
      r="${radius}"
      style="animation-delay: ${delay}s"
    />
    `,
  );
}

// =========================
// GENERATE SKILL STARS
// =========================

libraSkills.forEach((skill, index) => {
  const symbol = skill.type === "technical" ? "✦" : "☆";

  libraStars.insertAdjacentHTML(
    "beforeend",
    `
    <g
      class="libra-node"
      data-index="${index}"
      transform="translate(${skill.x}, ${skill.y})"
      role="button"
      tabindex="0"
      aria-label="${skill.name}"
      aria-pressed="false"
    >

      <circle
        class="libra-hit"
        r="20"
      />

      <text
        class="libra-astro-label"
        y="-17"
      >
        ${skill.star}
      </text>

      <text
        class="libra-symbol"
        y="7"
        style="animation-delay: ${index * -0.43}s"
      >
        ${symbol}
      </text>

      <text
        class="libra-skill-label"
        y="23"
      >
        ${skill.name}
      </text>

    </g>
    `,
  );
});

// =========================
// SELECT A STAR
// =========================

const libraNodes = document.querySelectorAll(".libra-node");

function selectLibraStar(index, node) {
  const skill = libraSkills[index];

  // Remember this star
  discoveredStars.add(index);

  // Remove previous selection
  libraNodes.forEach((star) => {
    star.classList.remove("selected");
    star.setAttribute("aria-pressed", "false");
  });

  // Illuminate selected star
  node.classList.add("selected", "discovered");
  node.setAttribute("aria-pressed", "true");

  // Display skill category
  const category =
    skill.type === "technical" ? "✦ TECHNICAL SKILL" : "☆ SOFT SKILL";

  libraCategory.textContent = category + (skill.star ? " / " + skill.star : "");

  // Display skill information
  libraSkill.textContent = skill.name;

  libraDescription.textContent = skill.description;

  // Restart information animation
  libraInfo.classList.remove("reveal");

  void libraInfo.offsetWidth;

  libraInfo.classList.add("reveal");

  // Update discovery counter
  const total = String(discoveredStars.size).padStart(2, "0");

  libraCount.textContent = `${total} / ${libraSkills.length} DISCOVERED`;

  // Check for completion
  if (
    discoveredStars.size === libraSkills.length &&
    !libraArchive.classList.contains("completed")
  ) {
    completeConstellation();
  }
}

// =========================
// CLICK AND KEYBOARD EVENTS
// =========================

libraNodes.forEach((node) => {
  const index = Number(node.dataset.index);

  node.addEventListener("click", () => {
    selectLibraStar(index, node);
  });

  node.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();

      selectLibraStar(index, node);
    }
  });
});

// =========================
// CONSTELLATION COMPLETED
// =========================

function completeConstellation() {
  libraArchive.classList.add("completed");

  libraCompletion.hidden = false;

  libraCount.textContent = "10 / 10 DISCOVERED ✦";
}
