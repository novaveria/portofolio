const tabs = document.querySelectorAll(".container-tab .tab");
const contents = document.querySelectorAll(".container-tab .tab-content");
const container = document.querySelector(".container-tab .content-container");
const leftPreview = document.querySelector(
  ".container-tab .preview-panel.left",
);
const rightPreview = document.querySelector(
  ".container-tab .preview-panel.right",
);

let currentIndex = 0;
let isDragging = false;
let startX = 0;
let currentX = 0;
let dragThreshold = 50;

const tabData = [
  {
    title: "Storybook",
    preview: "Comprehensive documentation is the foundation...",
  },
  {
    title: "About Me",
    preview: "Timely delivery is paramount to project success...",
  },
  {
    title: "Interest",
    preview: "Data-driven insights guide our decision-making...",
  },
];

function updatePreviews() {
  const leftIndex = (currentIndex - 1 + tabData.length) % tabData.length;
  const rightIndex = (currentIndex + 1) % tabData.length;

  leftPreview.innerHTML = `<h2>${tabData[leftIndex].title}</h2><p>${tabData[leftIndex].preview}</p>`;
  rightPreview.innerHTML = `<h2>${tabData[rightIndex].title}</h2><p>${tabData[rightIndex].preview}</p>`;
}

// Pastikan fungsi setActiveTab menggunakan display style yang benar
function setActiveTab(index) {
  currentIndex = index;

  tabs.forEach((tab, i) => {
    tab.classList.toggle("active", i === index);
  });

  contents.forEach((content, i) => {
    if (i === index) {
      content.classList.remove("hidden");
    } else {
      content.classList.add("hidden");
    }
  });

  updatePreviews();
}

function handleDragStart(e) {
  isDragging = true;
  startX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
  container.classList.add("dragging");
}

function handleDragMove(e) {
  if (!isDragging) return;

  currentX = e.type.includes("mouse") ? e.clientX : e.touches[0].clientX;
  const diff = currentX - startX;

  if (Math.abs(diff) > 10) {
    if (diff > 0) {
      leftPreview.classList.add("visible");
      rightPreview.classList.remove("visible");
    } else {
      rightPreview.classList.add("visible");
      leftPreview.classList.remove("visible");
    }
  }
}

function handleDragEnd(e) {
  if (!isDragging) return;

  isDragging = false;
  container.classList.remove("dragging");

  const diff = currentX - startX;

  leftPreview.classList.remove("visible");
  rightPreview.classList.remove("visible");

  if (Math.abs(diff) > dragThreshold) {
    if (diff > 0) {
      // Dragged right - go to previous (left content)
      currentIndex = (currentIndex - 1 + tabData.length) % tabData.length;
    } else {
      // Dragged left - go to next (right content)
      currentIndex = (currentIndex + 1) % tabData.length;
    }
    setActiveTab(currentIndex);
  }

  startX = 0;
  currentX = 0;
}

// Mouse events
container.addEventListener("mousedown", handleDragStart);
document.addEventListener("mousemove", handleDragMove);
document.addEventListener("mouseup", handleDragEnd);

// Touch events
container.addEventListener("touchstart", handleDragStart, {
  passive: true,
});
document.addEventListener("touchmove", handleDragMove, { passive: true });
document.addEventListener("touchend", handleDragEnd);

// Tab clicks
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const index = parseInt(tab.dataset.index);
    setActiveTab(index);
  });
});

// Prevent default drag behavior
container.addEventListener("dragstart", (e) => e.preventDefault());

// Initialize
updatePreviews();
