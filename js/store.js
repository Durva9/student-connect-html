// ── SC Store ─────────────────────────────────────────────
const SC = {
  get(key) {
    try { return JSON.parse(localStorage.getItem('sc_' + key) || '[]'); } catch { return []; }
  },
  set(key, val) {
    localStorage.setItem('sc_' + key, JSON.stringify(val));
  },
  getOne(key) {
    try { return JSON.parse(localStorage.getItem('sc_' + key)); } catch { return null; }
  },
  setOne(key, val) {
    localStorage.setItem('sc_' + key, JSON.stringify(val));
  }
};

// ── API helpers (Auth) ────────────────────────────────────
const SC_API_BASE = localStorage.getItem('sc_api_base') || 'http://127.0.0.1:8000';

async function scJsonFetch(path, { method = 'GET', body, token } = {}) {
  const res = await fetch(`${SC_API_BASE}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });

  let data = null;
  try { data = await res.json(); } catch { /* ignore */ }

  if (!res.ok) {
    const msg = (data && (data.detail || data.message)) || `Request failed (${res.status})`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return data;
}

async function scSignup({ full_name, email, password }) {
  return await scJsonFetch('/auth/signup', { method: 'POST', body: { full_name, email, password } });
}

async function scLogin({ email, password }) {
  return await scJsonFetch('/auth/login', { method: 'POST', body: { email, password } });
}

function scSetSession({ token, user }) {
  SC.setOne('token', token);
  SC.setOne('user', user);
}

const defaultProfile = {
  name: 'Student User', email: 'student@kjsit.edu.in',
  major: 'Computer Engineering', year: '3rd Year',
  bio: 'Passionate about technology and innovation.',
  interests: ['Web Development', 'AI/ML'], skills: ['React', 'Python'],
  linkedin: '', github: '', avatar: ''
};

function getInitials(name) {
  return (name || 'S').split(' ').map(n => n[0]).join('').toUpperCase();
}

function seedData() {
  if (SC.get('posts').length && SC.get('blogs').length) return;

  if (!SC.get('posts').length) {
    SC.set('posts', [
      { id: 1, author: 'Aarav Sharma', content: 'Just finished building a ML model that predicts student performance! Excited to share it with the community.', date: '2026-01-15', likes: 24, comments: [{ author: 'Sneha Gupta', text: 'This is amazing! Would love to collaborate.', date: '2026-01-15' }], likedByUser: false },
      { id: 2, author: 'Sneha Gupta', content: 'Looking for teammates for the upcoming hackathon next month. Need a backend dev and a UI/UX designer. DM me!', date: '2026-01-14', likes: 18, comments: [], likedByUser: false },
      { id: 3, author: 'Raj Deshmukh', content: 'Resources for DSA preparation that helped me crack my internship interviews at top tech companies.', date: '2026-01-13', likes: 45, comments: [{ author: 'Priya Patel', text: 'Thanks for sharing! Very helpful.', date: '2026-01-13' }], likedByUser: false }
    ]);
  }

  if (!SC.get('blogs').length) {
    SC.set('blogs', [
      { id: 1, title: 'Getting Started with Machine Learning', content: 'Machine learning is transforming industries across the globe. As students, understanding the fundamentals of ML can open doors to exciting career opportunities.\n\nIn this blog, I will walk you through the essential concepts you need to know to get started with machine learning, from supervised learning to neural networks.\n\nFirst, let us understand what machine learning actually is. At its core, ML is about enabling computers to learn from data without being explicitly programmed for every scenario.\n\nThe most important thing to remember is to start with the basics: linear regression, logistic regression, and decision trees before jumping into deep learning.', author: 'Aarav Sharma', date: '2026-01-10', category: 'Technology', readTime: '5 min' },
      { id: 2, title: 'How to Ace Your Internship Interviews', content: 'Internship season is here and many of us are preparing for technical interviews at top companies. Having gone through this process recently, I want to share some tips that helped me.\n\nFirst and foremost, master your data structures and algorithms. This is non-negotiable for most tech companies. Practice on platforms like LeetCode and HackerRank daily.\n\nSecond, build real projects. Interviewers love candidates who have hands-on experience. Your GitHub should showcase at least 2-3 solid projects.\n\nThird, practice system design basics even for internships. Knowing how to design a URL shortener or a chat system impresses interviewers greatly.', author: 'Raj Deshmukh', date: '2026-01-08', category: 'Career', readTime: '4 min' },
      { id: 3, title: 'Life at KJSIT — A Freshman Guide', content: 'Welcome to KJSIT! Your first year can be overwhelming but also incredibly exciting. Here is everything I wish someone had told me when I started.\n\nThe campus has amazing resources — from well-equipped labs to a great library. Make sure you explore all of them in your first semester.\n\nJoin at least one technical club and one non-technical club. The balance is important for your overall development.\n\nAttend every guest lecture you can. The industry professionals who visit campus share invaluable insights that you will not find in textbooks.', author: 'Sneha Gupta', date: '2026-01-05', category: 'Campus Life', readTime: '3 min' }
    ]);
  }
}

// ── Navbar + Sidebar HTML ─────────────────────────────────
function getNavbarHTML(activePage = '') {
  return `
  <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-profile">
      <a href="user-profile.html" class="sidebar-avatar" id="sidebarAvatar">S</a>
      <a href="user-profile.html" class="sidebar-username">My Profile</a>
    </div>
    <nav class="sidebar-nav">
      <a href="homepage.html" class="sidebar-link ${activePage==='homepage'?'active':''}"><i class="fas fa-home"></i> Feed</a>
      <a href="all-posts.html" class="sidebar-link ${activePage==='allposts'?'active':''}"><i class="fas fa-stream"></i> All Posts</a>
      <a href="read-blog.html" class="sidebar-link ${activePage==='blogs'?'active':''}"><i class="fas fa-blog"></i> Blogs</a>
      <a href="create-post.html" class="sidebar-link ${activePage==='createpost'?'active':''}"><i class="fas fa-plus-circle"></i> Create Post</a>
      <a href="search.html" class="sidebar-link ${activePage==='search'?'active':''}"><i class="fas fa-search"></i> Search</a>
      <a href="filter.html" class="sidebar-link ${activePage==='filter'?'active':''}"><i class="fas fa-users"></i> Find Teammate</a>
      <a href="settings.html" class="sidebar-link ${activePage==='settings'?'active':''}"><i class="fas fa-cog"></i> Settings</a>
    </nav>
    <div class="sidebar-footer">
      <a href="index.html" class="sidebar-logout"><i class="fas fa-sign-out-alt"></i> Logout</a>
    </div>
  </aside>

  <div class="page-container">
    <nav class="navbar glass-card">
      <button class="navbar-logo" onclick="toggleSidebar()" style="border:none;padding:0;">
        <div style="width:50px;height:50px;border-radius:50%;background:var(--color-primary);display:flex;align-items:center;justify-content:center;color:white;font-weight:800;font-size:1.1rem;">SC</div>
      </button>
      <div class="navbar-links">
        <a href="homepage.html" class="nav-link ${activePage==='homepage'?'active':''}"><i class="fas fa-home"></i> Home</a>
        <a href="all-posts.html" class="nav-link ${activePage==='allposts'?'active':''}"><i class="fas fa-th-large"></i> Posts</a>
        <a href="read-blog.html" class="nav-link ${activePage==='blogs'?'active':''}"><i class="fas fa-blog"></i> Blogs</a>
      </div>
      <div class="navbar-right">
        <a href="search.html" class="navbar-search"><i class="fas fa-search"></i> Search...</a>
        <a href="chatroom.html" class="navbar-icon-btn" title="Chat"><i class="fas fa-comment-dots"></i></a>
      </div>
    </nav>`;
}

function getFooterHTML() {
  return `
    <footer class="footer glass-card">
      <div class="footer-grid">
        <div>
          <div class="footer-title">StudentConnect</div>
          <p class="text-sm opacity-70">Connecting students at KJSIT. Share ideas, collaborate, and grow together.</p>
        </div>
        <div>
          <div class="footer-heading">Quick Links</div>
          <a href="homepage.html" class="footer-link">Dashboard</a>
          <a href="read-blog.html" class="footer-link">Blogs</a>
          <a href="all-posts.html" class="footer-link">Posts</a>
          <a href="faqs.html" class="footer-link">FAQs</a>
        </div>
        <div>
          <div class="footer-heading">KJSIT</div>
          <a href="https://kjsit.somaiya.edu.in" target="_blank" class="footer-link">Official Website</a>
          <a href="about.html" class="footer-link">About Us</a>
        </div>
        <div>
          <div class="footer-heading">Connect</div>
          <div class="footer-social">
            <a href="#" class="footer-link"><i class="fab fa-twitter"></i></a>
            <a href="#" class="footer-link"><i class="fab fa-instagram"></i></a>
            <a href="#" class="footer-link"><i class="fab fa-linkedin"></i></a>
            <a href="#" class="footer-link"><i class="fab fa-github"></i></a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">© 2026 StudentConnect — KJSIT. All rights reserved.</div>
    </footer>
  </div>`;
}

// ── Sidebar toggle ────────────────────────────────────────
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('open');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

// ── Toast ─────────────────────────────────────────────────
function showToast(msg, type = 'success') {
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<i class="fas fa-${type==='success'?'check-circle':'exclamation-circle'}"></i> ${msg}`;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

// ── Update sidebar avatar on load ─────────────────────────
function initSidebarAvatar() {
  const el = document.getElementById('sidebarAvatar');
  if (!el) return;
  const p = SC.getOne('profile');
  if (p?.avatar) {
    el.innerHTML = `<img src="${p.avatar}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
  } else {
    el.textContent = getInitials(p?.name || 'Student User');
  }
}