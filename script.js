const categories = [
  { name: "PDF & Documents", icon: "📄", count: "8 tools" },
  { name: "Image Tools", icon: "🖼️", count: "8 tools" },
  { name: "QR & Barcode", icon: "🔳", count: "4 tools" },
  { name: "Calculators", icon: "🧮", count: "7 tools" },
  { name: "Text & Writing", icon: "✍️", count: "6 tools" },
  { name: "AI Studio", icon: "🤖", count: "6 tools" },
  { name: "Student Tools", icon: "🎓", count: "4 tools" },
  { name: "Business Tools", icon: "💼", count: "3 tools" },
  { name: "Video & Audio", icon: "🎬", count: "2 tools" },
  { name: "Personal Tools", icon: "💰", count: "2 tools" }
];

const grid = document.getElementById("categoryGrid");
const search = document.getElementById("searchInput");
const themeButton = document.getElementById("themeToggle");

function showCategories(items) {
  grid.innerHTML = "";

  items.forEach(category => {
    const card = document.createElement("div");
    card.className = "category-card";

    card.innerHTML = `
      <span class="emoji">${category.icon}</span>
      <h3>${category.name}</h3>
      <p>${category.count}</p>
    `;

    card.addEventListener("click", () => {
      if (category.name === "PDF & Documents") {
        window.location.assign(
          "https://augupta.github.io/Madore/pdf-tools.html"
        );  
      } else {
        alert(category.name + " tools are coming soon!");
      }
    });

    grid.appendChild(card);
  });
}

showCategories(categories);

search.addEventListener("input", () => {
  const query = search.value.toLowerCase();

  const filtered = categories.filter(category =>
    category.name.toLowerCase().includes(query)
  );

  showCategories(filtered);
});

themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  themeButton.textContent =
    document.body.classList.contains("dark") ? "☀️" : "🌙";
});
