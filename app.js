// --- APPLICATION NAMESPACE ---
const app = {
  // Brand categories matching the 6 requested services
  categories: [
    "Video Editing",
    "Graphic Design",
    "Website Creation",
    "Digital Marketing",
    "Social Media",
    "Ad Shoot"
  ],

  // State Variables
  activeTab: 0,
  isAdmin: false,
  selectedFileBase64: null,
  selectedFileType: null,
  uploadSourceType: "file", // 'file' or 'link'

  // Default Portfolio Data (shown on first load)
  defaultPortfolio: [
    // 0. Video Editing
    {
      id: "vid-1",
      category: 0,
      title: "Luxury Watch Commercial Cuts",
      description: "A high-octane promotional reel focusing on cinematic macro cuts, sound design overlays, and custom speed ramps.",
      mediaType: "image", // Fallback preview
      mediaUrl: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=800&q=80",
      date: "May 2026"
    },
    {
      id: "vid-2",
      category: 0,
      title: "Music Festival Event Aftermovie",
      description: "Multi-cam synchronization, color matching, and heavy bass pacing capturing the energy of a live crowd.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=80",
      date: "April 2026"
    },
    // 1. Graphic Design
    {
      id: "graph-1",
      category: 1,
      title: "Elysian Skincare Brand Identity",
      description: "Visual identity design for an organic luxury brand including logos, typography guides, and premium packaging templates.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
      date: "June 2026"
    },
    {
      id: "graph-2",
      category: 1,
      title: "Cyberpunk Event Poster Series",
      description: "Highly detailed futuristic poster designs combining custom 3D typography and cyberpunk aesthetics.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
      date: "March 2026"
    },
    // 2. Website Creation
    {
      id: "web-1",
      category: 2,
      title: "Nova Luxury Real Estate Portal",
      description: "Sleek frontend dashboard for high-end properties built with responsive grid systems and glassmorphic UI cards.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      date: "June 2026"
    },
    {
      id: "web-2",
      category: 2,
      title: "Vesper Minimalist E-Commerce Platform",
      description: "Lightning-fast headless store designed with focus on typography, fluid slide animations, and mobile accessibility.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=800&q=80",
      date: "February 2026"
    },
    // 3. Digital Marketing
    {
      id: "mkt-1",
      category: 3,
      title: "Scaling Zenith App SaaS Funnel",
      description: "Strategic campaign restructuring, landing page AB tests, and conversion rate optimization scaling ARR by 120%.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      date: "May 2026"
    },
    {
      id: "mkt-2",
      category: 3,
      title: "Aura Cosmetics Performance Campaigns",
      description: "Social media ad placement, dynamic retargeting set ups, and visual copy scaling ad accounts from scratch.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=800&q=80",
      date: "April 2026"
    },
    // 4. Social Media Management
    {
      id: "soc-1",
      category: 4,
      title: "Solas Studio Aesthetic Feed Curation",
      description: "Comprehensive grid planning, aesthetic editing, storytelling reels, and community interactions driving organic growth.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=800&q=80",
      date: "June 2026"
    },
    {
      id: "soc-2",
      category: 4,
      title: "Apex Fitness Brand Launch System",
      description: "Monthly calendar production, interactive poll setups, daily DM responses, and key influencer outreach campaign.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
      date: "January 2026"
    },
    // 5. Ad Shoot / Cinematic
    {
      id: "ad-1",
      category: 5,
      title: "Aura Perfume Cinematic Commercial",
      description: "Studio shoot capturing fluid particles, glass refraction details, custom lighting setups, and dramatic color grading.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=800&q=80",
      date: "June 2026"
    },
    {
      id: "ad-2",
      category: 5,
      title: "Apex Fitness Equipment Studio Ad",
      description: "High-speed tracking shoots showcasing athlete movements in specialized lighting and heavy ambient environments.",
      mediaType: "image",
      mediaUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
      date: "March 2026"
    }
  ],

  // --- INITIALIZATION ---
  init() {
    // 1. Setup Local Storage for Portfolio Items
    if (!localStorage.getItem("valo_portfolio")) {
      localStorage.setItem("valo_portfolio", JSON.stringify(this.defaultPortfolio));
    }

    // 2. Setup Login Session Check
    if (sessionStorage.getItem("valo_admin_logged") === "true") {
      this.isAdmin = true;
      this.toggleAdminElements(true);
    }

    // 3. Bind DOM events
    this.bindEvents();

    // 4. Render active tab portfolio
    this.renderPortfolio();
  },

  // --- BIND DOM EVENTS ---
  bindEvents() {
    // Sticky header scroll trigger
    window.addEventListener("scroll", () => {
      const header = document.getElementById("mainHeader");
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    // Mobile Navigation Menu Toggle
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("open");
      const icon = menuToggle.querySelector("i");
      if (mobileMenu.classList.contains("open")) {
        icon.className = "fa-solid fa-xmark";
        document.body.classList.add("mobile-nav-active");
      } else {
        icon.className = "fa-solid fa-bars-staggered";
        document.body.classList.remove("mobile-nav-active");
      }
    });

    // Close mobile menu when nav link is clicked
    const mobileLinks = document.querySelectorAll(".mobile-nav-links a");
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        mobileMenu.classList.remove("open");
        menuToggle.querySelector("i").className = "fa-solid fa-bars-staggered";
        document.body.classList.remove("mobile-nav-active");
      });
    });
  },

  // --- PORTFOLIO SYSTEM ---
  getPortfolio() {
    return JSON.parse(localStorage.getItem("valo_portfolio")) || [];
  },

  savePortfolio(items) {
    localStorage.setItem("valo_portfolio", JSON.stringify(items));
  },

  setActiveTab(index) {
    this.activeTab = index;

    // Update Nav Buttons Styles
    const tabButtons = document.querySelectorAll(".tab-trigger");
    tabButtons.forEach((btn, idx) => {
      if (idx === index) {
        btn.classList.add("active");
      } else {
        btn.classList.remove("active");
      }
    });

    this.renderPortfolio();
  },

  navigateToTab(index) {
    // Swaps active tab and scrolls down smoothly
    this.setActiveTab(index);
    const portfolioSec = document.getElementById("portfolio");
    portfolioSec.scrollIntoView({ behavior: "smooth" });
  },

  renderPortfolio() {
    const grid = document.getElementById("portfolioGrid");
    grid.innerHTML = "";

    const items = this.getPortfolio().filter(item => item.category === this.activeTab);

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="portfolio-empty">
          <div class="portfolio-empty-icon"><i class="fa-solid fa-folder-open"></i></div>
          <h4 class="portfolio-empty-title">No Projects Uploaded Yet</h4>
          <p class="portfolio-empty-desc">Check back soon or ask our administrators to upload recent client projects in this category.</p>
        </div>
      `;
      return;
    }

    items.forEach(item => {
      const card = document.createElement("div");
      card.className = "portfolio-card";
      
      // Determine how to display the media based on url / content
      let mediaMarkup = "";
      
      if (item.mediaType === "video") {
        if (this.isEmbeddedVideoUrl(item.mediaUrl)) {
          mediaMarkup = `<iframe src="${item.mediaUrl}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        } else {
          mediaMarkup = `<video src="${item.mediaUrl}" controls loop muted playsinline></video>`;
        }
      } else {
        // Standard Image
        mediaMarkup = `<img src="${item.mediaUrl}" alt="${item.title}" onerror="this.src='assets/logo.jpg'">`;
      }

      card.innerHTML = `
        <div class="portfolio-media">
          <span class="portfolio-badge">${this.categories[item.category]}</span>
          ${mediaMarkup}
        </div>
        <div class="portfolio-info">
          <div class="portfolio-card-header">
            <h3 class="portfolio-card-title">${item.title}</h3>
            <p class="portfolio-card-desc">${item.description}</p>
          </div>
          <div class="portfolio-card-footer">
            <span class="portfolio-date"><i class="fa-regular fa-calendar"></i> ${item.date || 'June 2026'}</span>
            ${
              this.isAdmin 
              ? `<button class="btn-delete-item" style="display:flex;" onclick="app.deleteItem('${item.id}')"><i class="fa-solid fa-trash-can"></i> Delete</button>`
              : `<a href="#contact" class="portfolio-action">Inquire <i class="fa-solid fa-chevron-right"></i></a>`
            }
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  },

  // Helper to identify embedded YouTube or Vimeo iframe links
  isEmbeddedVideoUrl(url) {
    if (!url) return false;
    return url.includes("youtube.com/embed") || url.includes("player.vimeo.com") || url.includes("youtube.com/v/");
  },

  // --- ADMIN PORTAL LOGOUT/LOGIN ---
  openLoginModal() {
    // If already logged in, skip login screen and launch the dashboard
    if (this.isAdmin) {
      this.openDashboardModal();
      return;
    }
    document.getElementById("loginModal").classList.add("open");
    document.getElementById("adminPassword").focus();
  },

  closeLoginModal() {
    document.getElementById("loginModal").classList.remove("open");
    document.getElementById("loginForm").reset();
    document.getElementById("loginMessage").style.display = "none";
  },

  handleLogin(event) {
    event.preventDefault();
    const passwordInput = document.getElementById("adminPassword").value;
    const message = document.getElementById("loginMessage");

    if (passwordInput === "samar1234@1234") {
      this.isAdmin = true;
      sessionStorage.setItem("valo_admin_logged", "true");
      this.toggleAdminElements(true);
      
      message.className = "form-message success";
      message.textContent = "Authentication successful! Redirecting...";
      message.style.display = "block";

      setTimeout(() => {
        this.closeLoginModal();
        this.openDashboardModal();
        this.showToast("Logged in as Administrator", "success");
      }, 1000);
    } else {
      message.className = "form-message error";
      message.textContent = "Invalid administrator password. Try again.";
      message.style.display = "block";
      this.showToast("Authentication failed", "error");
    }
  },

  handleLogout() {
    this.isAdmin = false;
    sessionStorage.removeItem("valo_admin_logged");
    this.toggleAdminElements(false);
    this.closeDashboardModal();
    this.renderPortfolio(); // Re-render to hide delete buttons
    this.showToast("Logged out successfully", "success");
  },

  toggleAdminElements(show) {
    // Toggles delete buttons or specific elements across UI
    const adminBadges = document.querySelectorAll(".btn-admin-portal");
    adminBadges.forEach(badge => {
      badge.innerHTML = show 
        ? `<i class="fa-solid fa-unlock-keyhole" style="color:var(--gold-primary);"></i> Dashboard`
        : `<i class="fa-solid fa-lock"></i> Admin Portal`;
    });
    this.renderPortfolio();
  },

  // --- ADMIN DASHBOARD ACTIONS ---
  openDashboardModal() {
    document.getElementById("dashboardModal").classList.add("open");
    this.refreshAdminList();
  },

  closeDashboardModal() {
    document.getElementById("dashboardModal").classList.remove("open");
    this.resetUploadForm();
  },

  toggleSourceType(type) {
    this.uploadSourceType = type;
    const btnFile = document.getElementById("btnSourceFile");
    const btnLink = document.getElementById("btnSourceLink");
    const groupFile = document.getElementById("groupSourceFile");
    const groupLink = document.getElementById("groupSourceLink");

    if (type === "file") {
      btnFile.classList.add("active");
      btnLink.classList.remove("active");
      groupFile.style.display = "block";
      groupLink.style.display = "none";
    } else {
      btnFile.classList.remove("active");
      btnLink.classList.add("active");
      groupFile.style.display = "none";
      groupLink.style.display = "block";
    }
  },

  handleFileSelect(event) {
    const file = event.target.files[0];
    const preview = document.getElementById("fileNamePreview");
    
    if (!file) {
      preview.textContent = "No file chosen";
      this.selectedFileBase64 = null;
      this.selectedFileType = null;
      return;
    }

    preview.textContent = `${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;

    // Convert file to Base64 dataURL for localStorage storage mockup
    const reader = new FileReader();
    reader.onload = (e) => {
      this.selectedFileBase64 = e.target.result;
      this.selectedFileType = file.type.startsWith("video") ? "video" : "image";
    };
    reader.readAsDataURL(file);
  },

  resetUploadForm() {
    document.getElementById("uploadForm").reset();
    document.getElementById("fileNamePreview").textContent = "No file chosen";
    this.selectedFileBase64 = null;
    this.selectedFileType = null;
    this.toggleSourceType("file");
    document.getElementById("uploadMessage").style.display = "none";
  },

  handleUpload(event) {
    event.preventDefault();

    const category = parseInt(document.getElementById("itemCategory").value);
    const title = document.getElementById("itemTitle").value.trim();
    const description = document.getElementById("itemDesc").value.trim();
    const message = document.getElementById("uploadMessage");

    let mediaUrl = "";
    let mediaType = "image";

    // 1. Get file or url source data
    if (this.uploadSourceType === "file") {
      if (!this.selectedFileBase64) {
        message.className = "form-message error";
        message.textContent = "Please select a file to upload.";
        message.style.display = "block";
        return;
      }
      mediaUrl = this.selectedFileBase64;
      mediaType = this.selectedFileType;
    } else {
      const linkUrl = document.getElementById("itemLink").value.trim();
      if (!linkUrl) {
        message.className = "form-message error";
        message.textContent = "Please provide an external image or video URL.";
        message.style.display = "block";
        return;
      }
      mediaUrl = linkUrl;
      // Infer type from link path
      const lower = linkUrl.toLowerCase();
      if (this.isEmbeddedVideoUrl(linkUrl) || lower.endsWith(".mp4") || lower.endsWith(".webm") || lower.endsWith(".mov")) {
        mediaType = "video";
      } else {
        mediaType = "image";
      }
    }

    // 2. Build new item object
    const newItem = {
      id: "item-" + Date.now(),
      category: category,
      title: title,
      description: description,
      mediaType: mediaType,
      mediaUrl: mediaUrl,
      date: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" })
    };

    // 3. Save item
    try {
      const portfolio = this.getPortfolio();
      portfolio.unshift(newItem); // Add new item at the top
      this.savePortfolio(portfolio);

      message.className = "form-message success";
      message.textContent = "Item added to portfolio successfully!";
      message.style.display = "block";

      this.showToast("Portfolio item added!", "success");
      
      // Refresh views
      this.renderPortfolio();
      this.refreshAdminList();
      
      // Reset after a delay
      setTimeout(() => {
        this.resetUploadForm();
      }, 1500);

    } catch (e) {
      console.error("Storage error:", e);
      message.className = "form-message error";
      message.textContent = "Storage limit exceeded. Try using 'External URL' for larger media files instead of raw uploads.";
      message.style.display = "block";
      this.showToast("Storage quota limit reached", "error");
    }
  },

  deleteItem(id) {
    if (confirm("Are you sure you want to delete this portfolio item?")) {
      let portfolio = this.getPortfolio();
      portfolio = portfolio.filter(item => item.id !== id);
      this.savePortfolio(portfolio);

      this.showToast("Item deleted", "success");
      this.renderPortfolio();
      this.refreshAdminList();
    }
  },

  refreshAdminList() {
    const listContainer = document.getElementById("adminItemsList");
    listContainer.innerHTML = "";

    const filterVal = document.getElementById("filterCategory").value;
    let items = this.getPortfolio();

    if (filterVal !== "all") {
      const catId = parseInt(filterVal);
      items = items.filter(item => item.category === catId);
    }

    if (items.length === 0) {
      listContainer.innerHTML = `<div style="text-align:center; padding: 2rem; color: var(--text-secondary); font-size:0.85rem;">No items found in this section.</div>`;
      return;
    }

    items.forEach(item => {
      const row = document.createElement("div");
      row.className = "admin-item-row";
      row.innerHTML = `
        <div class="admin-item-info">
          <span class="admin-item-name">${item.title}</span>
          <span class="admin-item-cat">${this.categories[item.category]}</span>
        </div>
        <button class="btn-delete-item" style="display:flex; padding:0.3rem 0.6rem;" onclick="app.deleteItem('${item.id}')"><i class="fa-solid fa-trash-can"></i> Delete</button>
      `;
      listContainer.appendChild(row);
    });
  },

  // --- FLOATING TOAST SYSTEM ---
  showToast(text, type = "success") {
    const container = document.getElementById("toastContainer");
    
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    
    const icon = type === "success" 
      ? '<i class="fa-solid fa-circle-check toast-icon"></i>' 
      : '<i class="fa-solid fa-triangle-exclamation toast-icon"></i>';

    toast.innerHTML = `
      ${icon}
      <span class="toast-message">${text}</span>
    `;

    container.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      toast.classList.add("show");
    }, 10);

    // Remove toast after delay
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 3500);
  }
};

// --- INITIALIZE APPLICATION ON LOAD ---
document.addEventListener("DOMContentLoaded", () => {
  app.init();
});
