/* ================================== Date ====================================== */
const dateEl = document.getElementById('today-date');
const now = new Date();
dateEl.textContent = now.toLocaleDateString('en-GB', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric'
}) + ' · Term 2, Week 11';


/* ------------------------------- Theme toggle ------------------------------- */

const themeToggle = document.getElementById('theme-toggle');

// Get saved theme from localStorage or default to 'dark'
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? 'Dark Mode' : 'Light Mode';

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
  themeToggle.textContent = newTheme === 'dark' ? 'Dark Mode' : 'Light Mode';
});


/* ------------------------------------- Active nav ------------------------------------- */
document.querySelectorAll('.nav-item').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  });
});


/* ------------------------------------- Notification dot toggle ------------------------------------- */
const notifBtn = document.getElementById('notif-btn');
const notifDot = document.getElementById('notif-dot');
notifBtn.addEventListener('click', () => {
  notifDot.style.display = notifDot.style.display === 'none' ? 'block' : 'none';
});


/* ------------------------------------- Attendance data ------------------------------------- */
const attendanceData = [
  { label: 'Year 1', pct: 97 },
  { label: 'Year 2', pct: 91 },
  { label: 'Year 3', pct: 95 },
  { label: 'Year 4', pct: 88 },
  { label: 'Year 5', pct: 94 },
  { label: 'Year 6', pct: 96 },
];

const attBarsEl = document.getElementById('att-bars');

attendanceData.forEach(({ label, pct }) => {
  const color = pct < 90 ? '#E24B4A' : '#378ADD';
  attBarsEl.innerHTML += `
    <div class="att-row">
      <span class="att-class">${label}</span>
      <div class="att-track">
        <div class="att-fill" style="width:0%;background:${color}" data-target="${pct}"></div>
      </div>
      <span class="att-pct">${pct}%</span>
    </div>`;
});

/* ------------------------------------- Animate bars on load ------------------------------------- */
requestAnimationFrame(() => {
  document.querySelectorAll('.att-fill').forEach(el => {
    el.style.width = el.dataset.target + '%';
  });
});


/* ------------------------------------- Student data ------------------------------------- */
const students = [
  { initials: 'SA', name: 'Samson Anthony', cls: 'Year 3B', status: 'present', bg: '#E1F5EE', fg: '#0F6E56' },
  { initials: 'EA', name: 'Emmanuel Agba', cls: 'Year 4A', status: 'absent', bg: '#EEEDFE', fg: '#534AB7' },
  { initials: 'RR', name: 'Reuben Robinson', cls: 'Year 2C', status: 'late', bg: '#FBEAF0', fg: '#993556' },
  { initials: 'SV', name: 'Samson Victor', cls: 'Year 5B', status: 'present', bg: '#FAEEDA', fg: '#854F0B' },
  { initials: 'SS', name: 'Sammy Stixx', cls: 'Year 1A', status: 'present', bg: '#E6F1FB', fg: '#185FA5' },
];

const studentListEl = document.getElementById('student-list');

students.forEach(s => {
  const label = s.status.charAt(0).toUpperCase() + s.status.slice(1);
  studentListEl.innerHTML += `
    <div class="student-row">
      <div class="s-avatar" style="background:${s.bg};color:${s.fg}">${s.initials}</div>
      <div>
        <div class="s-name">${s.name}</div>
        <div class="s-class">${s.cls}</div>
      </div>
      <span class="s-status ${s.status}">${label}</span>
    </div>`;
});


/* ------------------------------------- Timetable data ------------------------------------- */
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

const schedule = [
  ['math', 'english', 'break', 'science'],
  ['english', 'math', 'break', 'art'],
  ['pe', 'english', 'break', 'math'],
  ['science', 'math', 'break', 'english'],
  ['art', 'pe', 'break', 'english'],
];

const slotLabels = {
  math: 'Maths',
  english: 'English',
  science: 'Science',
  art: 'Art',
  pe: 'P.E.',
  break: 'Break'
};

const ttEl = document.getElementById('timetable');

days.forEach((day, i) => {
  let html = `<div><div class="tt-day-label">${day}</div>`;
  schedule[i].forEach(slot => {
    html += `<div class="tt-slot ${slot}">${slotLabels[slot]}</div>`;
  });
  html += '</div>';
  ttEl.innerHTML += html;
});


/* ------------------------------------- Announcements data ------------------------------------- */
const announcements = [
  { tag: 'urgent', label: 'Urgent', title: 'Year 4 trip consent forms due', sub: 'Deadline: Wed 9 April' },
  { tag: 'event', label: 'Event', title: 'Inter-house sports day', sub: 'Friday 11 April · School field' },
  { tag: 'info', label: 'Info', title: 'Term 3 fee payment open', sub: 'Portal live from 10 April' },
];

const announceEl = document.getElementById('announce-list');

function renderAnnouncements() {
  announceEl.innerHTML = '';
  announcements.forEach(a => {
    announceEl.innerHTML += `
      <div class="announce-item">
        <span class="announce-tag ${a.tag}">${a.label}</span>
        <div class="announce-title">${a.title}</div>
        <div class="announce-sub">${a.sub}</div>
      </div>`;
  });
}

renderAnnouncements();

/* ------------------------------------- Post new announcement ------------------------------------- */
document.getElementById('post-btn').addEventListener('click', () => {
  const title = prompt('Announcement title:');
  if (!title) return;
  const sub = prompt('Details / date:') || '';
  announcements.unshift({ tag: 'info', label: 'Info', title, sub });
  renderAnnouncements();
});

/* ------------------------ Enrolled students and attendance ------------------------ */
const enrolledStudents = [
  ...students,
  { initials: 'AB', name: 'Adaobi Bello', cls: 'Year 6A', status: 'present', bg: '#E6F1FB', fg: '#185FA5' },
  { initials: 'JO', name: 'Joshua Okeke', cls: 'Year 2A', status: 'absent', bg: '#FAEEDA', fg: '#854F0B' },
];

const enrolledListEl = document.getElementById('enrolled-list');
const presentStudentListEl = document.getElementById('present-student-list');
const absentStudentListEl = document.getElementById('absent-student-list');

function studentAvatar(student) {
  return `<div class="s-avatar" style="background:${student.bg};color:${student.fg}">${student.initials}</div>`;
}

enrolledStudents.slice(0, 5).forEach(student => {
  enrolledListEl.innerHTML += `
    <div class="enrolled-student">
      ${studentAvatar(student)}
      <div class="enrolled-student-meta">
        <div class="s-name">${student.name}</div>
        <div class="s-class">${student.cls}</div>
      </div>
      <span class="enrolled-student-year">Enrolled</span>
    </div>`;
});

function renderAttendanceStudents(container, list) {
  list.forEach(student => {
    container.innerHTML += `
      <div class="attendance-student">
        ${studentAvatar(student)}
        <div class="attendance-student-meta">
          <div class="s-name">${student.name}</div>
          <div class="s-class">${student.cls}</div>
        </div>
      </div>`;
  });
}

renderAttendanceStudents(presentStudentListEl, enrolledStudents.filter(s => s.status === 'present').slice(0, 3));
renderAttendanceStudents(absentStudentListEl, enrolledStudents.filter(s => s.status === 'absent').slice(0, 3));
