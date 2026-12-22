'use strict';

// Add your public details before publishing. Blank links remain hidden.
const profileLinks = {
  email: '',
  github: ''
};

const projects = {
  analyzer: {
    title: 'AI Document Analyzer', category: 'AI · Document processing',
    description: 'A Python-based Streamlit application designed to make information in PDF documents more accessible.',
    features: ['Upload PDF documents and extract text.', 'Generate a concise summary and optionally translate it.', 'Provide audio output and a word cloud.', 'Export the processed results as a PDF.'],
    stack: ['Python', 'Streamlit', 'Text processing', 'PDF'], source: ''
  },
  movie: {
    title: 'Movie Recommendation System', category: 'Machine learning',
    description: 'A content-based recommendation project that groups movies using their text features and finds similar titles.',
    features: ['Represent movie metadata with TF-IDF vectors.', 'Group similar movies using K-means clustering.', 'Use cosine similarity to identify relevant recommendations.'],
    stack: ['Python', 'TF-IDF', 'K-means', 'Cosine similarity'], source: ''
  },
  spotify: {
    title: 'Spotify Analytics Dashboard', category: 'Business intelligence',
    description: 'A Power BI project exploring a prepared music dataset to communicate patterns in streaming and listening behavior. This is a portfolio dataset, not official Spotify reporting.',
    features: ['Compare streams across languages and genres.', 'Explore listener demographics and playlist categories.', 'Use interactive visualizations to identify patterns.'],
    stack: ['Power BI', 'Excel', 'Data visualization'], source: ''
  },
  school: {
    title: 'School Fee Management System', category: 'Full-stack development',
    description: 'A web-based academic project for organizing school fee records and payments using structured database storage.',
    features: ['Manage student fee information.', 'Store records in MySQL.', 'Build web pages using Flask, HTML, CSS and JavaScript.', 'Use ReportLab for document generation.'],
    stack: ['Python', 'Flask', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'ReportLab'], source: ''
  },
  sign: {
    title: 'Real-Time Sign Language Interpreter', category: 'Computer vision',
    description: 'A webcam-based sign recognition project using a custom TensorFlow object detection pipeline and transfer learning.',
    features: ['Collect and annotate gesture data.', 'Prepare TFRecords and label mapping.', 'Use SSD MobileNet for alphabet gesture detection.', 'Display bounding boxes, gesture labels and confidence scores.'],
    stack: ['Python', 'OpenCV', 'TensorFlow', 'SSD MobileNet'], source: ''
  },
  dns: {
    title: 'DNS Query Tool', category: 'Computer networks',
    description: 'A Streamlit utility for investigating DNS records and understanding domain name resolution.',
    features: ['Query A, AAAA, MX, NS, TXT, CNAME and SOA records.', 'Configure resolver IP, timeout and retry settings.', 'Display responses and export them to CSV.'],
    stack: ['Python', 'dnspython', 'Streamlit', 'CSV'], source: ''
  }
};

const root = document.documentElement;
const themeButton = document.querySelector('.theme-toggle');
function syncTheme() {
  const dark = root.dataset.theme === 'dark';
  themeButton.querySelector('.theme-icon').textContent = dark ? '☀' : '☾';
  themeButton.querySelector('.theme-label').textContent = dark ? 'Light' : 'Dark';
  themeButton.setAttribute('aria-label', 'Switch to ' + (dark ? 'light' : 'dark') + ' mode');
}
syncTheme();
themeButton.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('redha-theme', root.dataset.theme); } catch (_) {}
  syncTheme();
});

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if(event.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuButton.focus(); } });
document.addEventListener('click', event => { if(nav.classList.contains('open') && !nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false); });
window.matchMedia('(min-width: 900px)').addEventListener('change', () => setMenu(false));

const dialog = document.getElementById('project-dialog');
const sourceLink = document.getElementById('dialog-source');
let previousFocus;
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.project];
    if (!project) return;
    previousFocus = button;
    document.getElementById('dialog-title').textContent = project.title;
    document.getElementById('dialog-category').textContent = project.category;
    document.getElementById('dialog-description').textContent = project.description;
    const features = document.getElementById('dialog-features');
    features.replaceChildren(...project.features.map(feature => {
      const item = document.createElement('li'); item.textContent = feature; return item;
    }));
    const tags = document.getElementById('dialog-tags');
    tags.replaceChildren(...project.stack.map(technology => {
      const tag = document.createElement('span'); tag.textContent = technology; return tag;
    }));
    sourceLink.hidden = !project.source;
    if (project.source) sourceLink.href = project.source; else sourceLink.removeAttribute('href');
    dialog.showModal();
    dialog.querySelector('.close-dialog').focus();
  });
});
dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if(event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => previousFocus?.focus());

if (profileLinks.email) {
  const link = document.getElementById('email-link');
  link.href = 'mailto:' + profileLinks.email; link.hidden = false;
}
if (profileLinks.github) {
  const link = document.getElementById('github-link');
  link.href = profileLinks.github; link.hidden = false;
}
document.getElementById('year').textContent = new Date().getFullYear();
