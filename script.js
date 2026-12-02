
const ADMIN_NUMBER = "923406348515";

const brands = [
  { name: "Infinix", icon: "I", models: ["Smart 20", "Hot 70 Pro", "Note Edge", "Hot Series", "Note Series", "Zero Series"] },
  { name: "Tecno", icon: "T", models: ["Spark Series", "Camon Series", "Pova Series", "Phantom Series"] },
  { name: "itel", icon: "i", models: ["A Series", "S Series", "P Series"] },
  { name: "Samsung", icon: "S", models: ["Galaxy A Series", "Galaxy S Series", "Galaxy M Series"] },
  { name: "Realme", icon: "R", models: ["C Series", "Note Series", "Number Series", "GT Series"] },
  { name: "Oppo", icon: "O", models: ["A Series", "Reno Series", "Find Series"] },
  { name: "Xiaomi", icon: "X", models: ["Redmi Series", "POCO Series", "Xiaomi Series"] },
  { name: "Apple", icon: "A", models: ["iPhone 11–16 Family", "Other supported models"] }
];

const services = [
  {
    icon: "🔌",
    name: "Plugin Support",
    description: "Authorized security plugin troubleshooting."
  },
  {
    icon: "🔐",
    name: "FRP / Google Recovery",
    description: "Owner-verified Google account recovery assistance."
  },
  {
    icon: "📱",
    name: "Mi Account Recovery",
    description: "Account recovery for authorized device owners."
  },
  {
    icon: "🍎",
    name: "Apple iCloud Support",
    description: "Official Apple account and activation assistance."
  },
  {
    icon: "⚡",
    name: "Firmware & Flashing",
    description: "Authorized firmware and software repair support."
  },
  {
    icon: "🛠️",
    name: "Device Diagnostics",
    description: "Professional device troubleshooting."
  }
];

// WhatsApp contact
function contactAdmin(message) {
  const url =
    `https://wa.me/${ADMIN_NUMBER}?text=${encodeURIComponent(message)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}

// Sidebar navigation
document.querySelectorAll(".nav").forEach(button => {
  button.addEventListener("click", () => {
    const target = button.dataset.page;

    document.querySelectorAll(".page").forEach(page => {
      page.classList.remove("active");
    });

    document.querySelectorAll(".nav").forEach(nav => {
      nav.classList.remove("active");
    });

    document.getElementById(target).classList.add("active");
    button.classList.add("active");
  });
});

// Quick access buttons
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector('[data-page="brands"]').click();
  });
});

// Brand cards
const brandGrid = document.getElementById("brandGrid");

brands.forEach(brand => {
  const card = document.createElement("div");
  card.className = "service-card";

  const heading = document.createElement("h3");
  heading.textContent = brand.icon + "  " + brand.name.toUpperCase();

  const description = document.createElement("p");
  description.textContent = brand.models.join(" • ");

  const button = document.createElement("button");
  button.textContent = "SELECT BRAND →";

  button.addEventListener("click", () => {
    contactAdmin(
      `Hello UGC NINJA Admin, I need authorized support for ${brand.name}. Please share available models and service information.`
    );
  });

  card.append(heading, description, button);
  brandGrid.appendChild(card);
});

// Service cards
const serviceGrid = document.getElementById("serviceGrid");

services.forEach(service => {
  const card = document.createElement("div");
  card.className = "service-card";

  const icon = document.createElement("div");
  icon.textContent = service.icon;
  icon.style.fontSize = "28px";

  const heading = document.createElement("h3");
  heading.textContent = service.name;

  const description = document.createElement("p");
  description.textContent = service.description;

  const button = document.createElement("button");
  button.textContent = "CONTACT ADMIN →";

  button.addEventListener("click", () => {
    contactAdmin(
      `Hello UGC NINJA Admin, I want information about ${service.name}. I own the device or have authorization to service it. Please guide me.`
    );
  });

  card.append(icon, heading, description, button);
  serviceGrid.appendChild(card);
});
