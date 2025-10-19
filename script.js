// ===== Theme Toggle =====
const themeBtn = document.getElementById('themeToggle');

if (themeBtn) {
  // load theme from localStorage
  if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeBtn.textContent = '☀️ Light Mode';
  }

  themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const dark = document.body.classList.contains('dark');
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    themeBtn.textContent = dark ? '☀️ Light Mode' : '🌙 Dark Mode';
  });
}

// ===== Progress Placeholder =====
const progressBar = document.getElementById('progress');
const progressText = document.getElementById('progressText');
if (progressBar && progressText) {
  // هنا هنضيف التقدم بعدين لما نربط الفصول والاختبارات
  const completed = localStorage.getItem('course_progress') || 0;
  progressBar.style.width = completed + '%';
  progressText.textContent = completed + '% completed';
}

// ===== Book Buttons in Index Page =====
const viewBookBtn = document.getElementById('viewBook');
const downloadBookBtn = document.getElementById('downloadBook');

if (viewBookBtn) {
  viewBookBtn.addEventListener('click', () => {
    window.location.href = 'book.html';
  });
}

if (downloadBookBtn) {
  downloadBookBtn.addEventListener('click', () => {
    window.open('medical_records.pdf', '_blank');
  });
}

// ===== Save Chapter Completion Placeholder =====
// (هنفعلها لما نضيف صفحات الشرح)
