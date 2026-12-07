// ============================================================
//  ELITE — Student Survival OS  v3.0  FINAL
//  Team: Mahmud Lawan, Andika Maulana, Setyadi, Nabilah Syawa Rusardi, Rafeef Ihsan Munarak
//  Data Science 2025 — UMSU
// ============================================================

const i18n = {
  en: {
    brandTagline:"Student Survival OS",welcomeBack:"Welcome Back",loginSubtitle:"Sign in to continue your academic journey",
    email:"Email",password:"Password",signIn:"Sign In",or:"or",tryDemo:"Try Demo Account",
    noAccount:"Don't have an account?",signUp:"Sign Up",createAccount:"Create Account",
    signupSubtitle:"Join thousands of students mastering their academics",fullName:"Full Name",
    haveAccount:"Already have an account?",navDashboard:"Dashboard",navClasses:"Classes",
    navAssignments:"Assignments",navGroups:"Groups",navDiscussions:"Discussions",navGPA:"GPA Tracker",
    navFocus:"Focus Mode",navResources:"Resources",navAbout:"About",student:"Student",
    notifications:"Notifications",morning:"Morning",afternoon:"Afternoon",evening:"Evening",greeting:"Good",
    upcomingDeadlines:"Upcoming Deadlines",todaySchedule:"Today's Schedule",taskProgress:"Task Progress",
    addAssignment:"+ Add Assignment",addClass:"+ Add Class",allStatus:"All",notStarted:"Not Started",
    inProgress:"In Progress",completed:"Completed",highPriority:"High",mediumPriority:"Medium",lowPriority:"Low",
    deadline:"Deadline",subject:"Subject",priority:"Priority",progress:"Progress",estimatedTime:"Est. Time (hrs)",
    status:"Status",save:"Save",cancel:"Cancel",delete:"Delete",edit:"Edit",safe:"Safe",atRisk:"At Risk",late:"Late",
    focusTimer:"Focus Timer",workSession:"Work (25 min)",shortBreak:"Short Break",longBreak:"Long Break",
    start:"Start",pause:"Pause",reset:"Reset",sessionHistory:"Session History",
    currentGPA:"Current GPA",targetGPA:"Target GPA",addSubject:"+ Add Subject",grade:"Grade",credits:"Credits",
    typeMessage:"Type a message...",newChannel:"New Channel",createGroup:"+ Create Group",
    addResource:"+ Add Resource",noAssignments:"No assignments yet",noAssignmentsMsg:"Add your first assignment to get started",
    noClasses:"No classes added",noClassesMsg:"Add your classes to build your schedule",
    version:"Version 3.0",smartPlatform:"Smart Student Platform",
    totalAssignments:"Total Assignments",completedTasks:"Completed",pendingTasks:"Pending",stressLevel:"Stress Level",
    lecturer:"Lecturer",location:"Location",day:"Day",time:"Time",className:"Class Name",
    monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",
    members:"Members",projectName:"Project Name",description:"Description",dueDate:"Due Date",
    noSessions:"No sessions yet",logoutSuccess:"Logged out",loginSuccess:"Welcome back,",
    signupSuccess:"Account created! Welcome,",assignmentAdded:"Assignment added!",classAdded:"Class added!",
    groupCreated:"Group created!",resourceAdded:"Resource added!",fillRequired:"Please fill all required fields",
    sessionComplete:"Session complete! Great work 🎉",noGroups:"No group projects yet",
    noGroupsMsg:"Create a project to collaborate",noResources:"No resources yet",
    noResourcesMsg:"Add notes and links for each subject",
    wrongPassword:"Wrong password. Please try again.",accountNotFound:"Account not found. Please sign up first.",
    accountExists:"Email already registered. Please sign in.",
    joinGroup:"Join Group",leaveGroup:"Leave Group",openGroup:"Open Group",
    back:"← Back",noMessages:"No messages yet. Start the conversation!",
    joinedGroup:"You joined the group!",leftGroup:"You left the group.",
    notes:"Notes",links:"Links",groupChat:"Group Chat",groupInfo:"Group Info",tasks:"Tasks",
    addTask:"+ Add Task",taskTitle:"Task title",assignTo:"Assign to member",allResources:"All Resources",
    openResource:"Click to open →",teamTitle:"Development Team",developedBy:"Developed by",
  },
  id: {
    brandTagline:"OS Kelangsungan Mahasiswa",welcomeBack:"Selamat Datang Kembali",
    loginSubtitle:"Masuk untuk melanjutkan perjalanan akademikmu",
    email:"Email",password:"Kata Sandi",signIn:"Masuk",or:"atau",tryDemo:"Coba Akun Demo",
    noAccount:"Belum punya akun?",signUp:"Daftar",createAccount:"Buat Akun",
    signupSubtitle:"Bergabung dengan ribuan mahasiswa",fullName:"Nama Lengkap",
    haveAccount:"Sudah punya akun?",navDashboard:"Dasbor",navClasses:"Kelas",
    navAssignments:"Tugas",navGroups:"Grup",navDiscussions:"Diskusi",navGPA:"Pelacak IPK",
    navFocus:"Mode Fokus",navResources:"Sumber Belajar",navAbout:"Tentang",student:"Mahasiswa",
    notifications:"Notifikasi",morning:"Pagi",afternoon:"Siang",evening:"Malam",greeting:"Selamat",
    upcomingDeadlines:"Deadline Mendatang",todaySchedule:"Jadwal Hari Ini",taskProgress:"Kemajuan Tugas",
    addAssignment:"+ Tambah Tugas",addClass:"+ Tambah Kelas",allStatus:"Semua",notStarted:"Belum Dimulai",
    inProgress:"Sedang Dikerjakan",completed:"Selesai",highPriority:"Tinggi",mediumPriority:"Sedang",lowPriority:"Rendah",
    deadline:"Deadline",subject:"Mata Kuliah",priority:"Prioritas",progress:"Kemajuan",estimatedTime:"Estimasi Waktu (jam)",
    status:"Status",save:"Simpan",cancel:"Batal",delete:"Hapus",edit:"Edit",safe:"Aman",atRisk:"Berisiko",late:"Terlambat",
    focusTimer:"Timer Fokus",workSession:"Kerja (25 mnt)",shortBreak:"Istirahat Singkat",longBreak:"Istirahat Panjang",
    start:"Mulai",pause:"Jeda",reset:"Reset",sessionHistory:"Riwayat Sesi",
    currentGPA:"IPK Saat Ini",targetGPA:"Target IPK",addSubject:"+ Tambah Mata Kuliah",grade:"Nilai",credits:"SKS",
    typeMessage:"Ketik pesan...",newChannel:"Saluran Baru",createGroup:"+ Buat Kelompok",
    addResource:"+ Tambah Sumber",noAssignments:"Belum ada tugas",noAssignmentsMsg:"Tambahkan tugas pertamamu",
    noClasses:"Belum ada kelas",noClassesMsg:"Tambahkan kelas untuk membuat jadwal",
    version:"Versi 3.0",smartPlatform:"Platform Mahasiswa Cerdas",
    totalAssignments:"Total Tugas",completedTasks:"Selesai",pendingTasks:"Tertunda",stressLevel:"Tingkat Stres",
    lecturer:"Dosen",location:"Lokasi",day:"Hari",time:"Waktu",className:"Nama Kelas",
    monday:"Sen",tuesday:"Sel",wednesday:"Rab",thursday:"Kam",friday:"Jum",
    members:"Anggota",projectName:"Nama Proyek",description:"Deskripsi",dueDate:"Tanggal Due",
    noSessions:"Belum ada sesi",logoutSuccess:"Berhasil keluar",loginSuccess:"Selamat datang kembali,",
    signupSuccess:"Akun dibuat! Selamat datang,",assignmentAdded:"Tugas ditambahkan!",classAdded:"Kelas ditambahkan!",
    groupCreated:"Grup dibuat!",resourceAdded:"Sumber ditambahkan!",fillRequired:"Harap isi semua kolom yang wajib",
    sessionComplete:"Sesi selesai! Kerja bagus 🎉",noGroups:"Belum ada proyek kelompok",
    noGroupsMsg:"Buat proyek untuk berkolaborasi",noResources:"Belum ada sumber belajar",
    noResourcesMsg:"Tambahkan catatan dan tautan per mata kuliah",
    wrongPassword:"Kata sandi salah. Coba lagi.",accountNotFound:"Akun tidak ditemukan. Silakan daftar.",
    accountExists:"Email sudah terdaftar. Silakan masuk.",
    joinGroup:"Gabung Grup",leaveGroup:"Keluar Grup",openGroup:"Buka Grup",
    back:"← Kembali",noMessages:"Belum ada pesan. Mulai percakapan!",
    joinedGroup:"Kamu bergabung dengan grup!",leftGroup:"Kamu keluar dari grup.",
    notes:"Catatan",links:"Tautan",groupChat:"Chat Grup",groupInfo:"Info Grup",tasks:"Tugas",
    addTask:"+ Tambah Tugas",taskTitle:"Judul tugas",assignTo:"Tugaskan ke anggota",allResources:"Semua Sumber",
    openResource:"Klik untuk membuka →",teamTitle:"Tim Pengembang",developedBy:"Dikembangkan oleh",
  }
};

// ===== STORAGE — data persists across browser sessions =====
const DB = {
  get(k)    { try { return JSON.parse(localStorage.getItem('elitev3_'+k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('elitev3_'+k, JSON.stringify(v)); } catch {} },
  del(k)    { localStorage.removeItem('elitev3_'+k); }
};

function todayStr()    { return new Date().toISOString().split('T')[0]; }
function daysAdd(n)    { const d=new Date(); d.setDate(d.getDate()+n); return d.toISOString().split('T')[0]; }
function nowTime()     { const n=new Date(); return pad(n.getHours())+':'+pad(n.getMinutes()); }
function pad(x)        { return String(x).padStart(2,'0'); }
function val(id)       { const el=document.getElementById(id); return el?(el.value||'').trim():''; }

// ===== SEED DEMO DATA =====
function seedOnce() {
  if (DB.get('seeded_v3')) return;
  DB.set('accounts', [
    { name:'Mahmud Lawan',      email:'demo@elite.com',    pass:'demo123' },
    { name:'Setyadi Nugroho',   email:'setyadi@elite.com', pass:'pass123' },
    { name:'Andika Maulana',     email:'andika@elite.com',  pass:'pass123' },
    { name:'Nabilah Syawa Rusardi', email:'nabilah@elite.com', pass:'pass123' },
    { name:'Rafeef Ihsan Mubarak', email:'rafeef@elite.com', pass:'pass123' },
  ]);
  const me = 'demo@elite.com';
  DB.set('asgn_'+me, [
    { id:1, title:'Research Paper on AI Ethics',  subject:'AI Fundamentals', deadline:daysAdd(3),  priority:'high',   progress:45, estTime:8,  status:'in-progress' },
    { id:2, title:'Database Design Project',       subject:'Database Systems', deadline:daysAdd(7),  priority:'medium', progress:20, estTime:12, status:'in-progress' },
    { id:3, title:'Statistics Assignment #4',      subject:'Statistics',       deadline:daysAdd(1),  priority:'high',   progress:80, estTime:3,  status:'in-progress' },
    { id:4, title:'Python Data Visualization',     subject:'Data Science',     deadline:daysAdd(14), priority:'low',    progress:0,  estTime:5,  status:'not-started' },
  ]);
  DB.set('cls_'+me, [
    { id:1, name:'AI Fundamentals',  lecturer:'Dr. Mhd. Basri', time:'08:00', day:'monday',    location:'Room A201', color:'#6c63ff' },
    { id:2, name:'Database Systems', lecturer:'Prof. Setyadi',  time:'10:00', day:'tuesday',   location:'Lab DB',    color:'#f5c842' },
    { id:3, name:'Statistics',       lecturer:'Dr. Alena A.',   time:'13:00', day:'wednesday', location:'Room B102', color:'#2dd4a0' },
    { id:4, name:'Data Science',     lecturer:'Dr. Ahmad',      time:'09:00', day:'thursday',  location:'Lab DS',    color:'#ff9f43' },
  ]);
  DB.set('grd_'+me, [
    { id:1, subject:'AI Fundamentals',  grade:88, credits:3 },
    { id:2, subject:'Database Systems', grade:92, credits:3 },
    { id:3, subject:'Statistics',        grade:78, credits:3 },
    { id:4, subject:'Data Science',      grade:95, credits:4 },
  ]);
  DB.set('res_'+me, [
    { id:1, subject:'AI Fundamentals',  type:'note', title:'Chapter 5 Notes',    content:'Key points on neural networks:\n• Perceptrons are the basic units\n• Backpropagation adjusts weights\n• Activation functions: ReLU, Sigmoid, Tanh\n• Deep networks have multiple hidden layers' },
    { id:2, subject:'Database Systems', type:'link', title:'SQL Tutorial',        url:'https://sqlzoo.net',         desc:'Interactive SQL practice exercises' },
    { id:3, subject:'Statistics',        type:'note', title:'Probability Formulas',content:'P(A∪B) = P(A) + P(B) - P(A∩B)\nBayes: P(A|B) = P(B|A)·P(A)/P(B)\nNormal distribution: μ = mean, σ = std deviation' },
    { id:4, subject:'Data Science',      type:'link', title:'Kaggle Datasets',    url:'https://kaggle.com/datasets',desc:'Free datasets for practice and projects' },
  ]);
  // SHARED groups — visible to ALL users
  DB.set('groups', [
    { id:1, name:'Smart City Data Analysis', creator:me, members:[me], deadline:daysAdd(10), progress:60,
      description:'Analyzing urban data to support smart city planning and development.',
      tasks:[ {id:1,title:'Literature review',assignedTo:'Mahmud Lawan',done:true}, {id:2,title:'Data collection',assignedTo:'',done:false}, {id:3,title:'Analysis & report',assignedTo:'',done:false} ] },
    { id:2, name:'ML Predictive Model', creator:'setyadi@elite.com', members:['setyadi@elite.com'], deadline:daysAdd(18), progress:30,
      description:'Building a machine learning model to predict student academic performance.',
      tasks:[ {id:1,title:'Define model architecture',assignedTo:'',done:false}, {id:2,title:'Collect training data',assignedTo:'',done:false} ] },
  ]);
  // SHARED channels — visible to ALL users
  DB.set('channels', [
    { id:1, name:'ai-fundamentals',  subject:'AI Fundamentals'  },
    { id:2, name:'database-systems', subject:'Database Systems'  },
    { id:3, name:'statistics',       subject:'Statistics'        },
    { id:4, name:'general',          subject:'General'           },
  ]);
  DB.set('msg_1', [
    { user:'Mahmud Lawan',     av:'M', color:'#6c63ff', text:'Has everyone read Chapter 5 on neural networks?', time:'09:14' },
    { user:'Setyadi Nugroho',  av:'S', color:'#f5c842', text:'Yes! The backpropagation part was quite tricky.', time:'09:18' },
    { user:'Andika Maulana',      av:'A', color:'#2dd4a0', text:'I found a great explanation video, sharing later!', time:'09:22' },
  ]);
  DB.set('msg_4', [
    { user:'Nabilah Syawa Rusardi', av:'N', color:'#ff9f43', text:'Reminder: assignment submission is this Friday!', time:'11:00' },
    { user:'Mahmud Lawan',     av:'M', color:'#6c63ff', text:'Thanks! Almost done with mine already.', time:'11:05' },
  ]);
  DB.set('seeded_v3', true);
}

// ===== APP STATE =====
let lang = 'en';
let CU   = null; // current user
let page = 'dashboard';
let activeCh    = 1;
let activeGrpId = null;
let activeGrpTab= 'info';
let activeResSub= null;
let aFilter     = 'all';
let chatIv      = null;

function t(k) { return i18n[lang][k] || i18n.en[k] || k; }

// ===== LANGUAGE =====
function setLang(l) {
  lang = l;
  document.getElementById('btn-en').classList.toggle('active', l==='en');
  document.getElementById('btn-id').classList.toggle('active', l==='id');
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const k = el.getAttribute('data-i18n');
    if (i18n[l][k]) el.tagName==='INPUT' ? el.placeholder=i18n[l][k] : el.textContent=i18n[l][k];
  });
  renderPage(page);
}

// ===== USER DATA SHORTCUTS =====
const UD = {
  asgn()    { return DB.get('asgn_'+CU.email) || []; },
  setAsgn(d){ DB.set('asgn_'+CU.email, d); },
  cls()     { return DB.get('cls_'+CU.email)  || []; },
  setCls(d) { DB.set('cls_'+CU.email, d); },
  grd()     { return DB.get('grd_'+CU.email)  || []; },
  setGrd(d) { DB.set('grd_'+CU.email, d); },
  res()     { return DB.get('res_'+CU.email)  || []; },
  setRes(d) { DB.set('res_'+CU.email, d); },
  sess()    { return DB.get('sess_'+CU.email) || []; },
  setSess(d){ DB.set('sess_'+CU.email, d); },
  tgpa()    { return parseFloat(DB.get('tgpa_'+CU.email) || 3.75); },
  setTgpa(v){ DB.set('tgpa_'+CU.email, v); },
};

// ===== AUTH =====
function handleLogin() {
  const email = (document.getElementById('login-email').value||'').trim().toLowerCase();
  const pass  = (document.getElementById('login-password').value||'').trim();
  if (!email||!pass) { toast(t('fillRequired'),'error'); return; }
  const accs = DB.get('accounts')||[];
  const acc  = accs.find(a=>a.email===email);
  if (!acc)         { toast(t('accountNotFound'),'error'); return; }
  if (acc.pass!==pass){ toast(t('wrongPassword'),'error'); return; }
  doLogin(acc);
}

function handleDemoLogin() { doLogin((DB.get('accounts')||[])[0]); }

function doLogin(acc) {
  CU = acc;
  DB.set('sess_active', acc.email);
  document.getElementById('auth-screen').classList.add('hidden');
  document.getElementById('main-app').classList.remove('hidden');
  document.getElementById('sidebar-username').textContent = acc.name;
  document.getElementById('user-avatar').textContent = acc.name[0].toUpperCase();
  toast(t('loginSuccess')+' '+acc.name.split(' ')[0]+'!','success');
  showPage('dashboard');
}

function handleSignup() {
  const name  = (document.getElementById('signup-name').value||'').trim();
  const email = (document.getElementById('signup-email').value||'').trim().toLowerCase();
  const pass  = (document.getElementById('signup-password').value||'').trim();
  if (!name||!email||!pass) { toast(t('fillRequired'),'error'); return; }
  const accs = DB.get('accounts')||[];
  if (accs.find(a=>a.email===email)) { toast(t('accountExists'),'error'); return; }
  const acc = { name, email, pass };
  accs.push(acc);
  DB.set('accounts', accs);
  // Initialize empty data
  DB.set('asgn_'+email, []);
  DB.set('cls_'+email,  []);
  DB.set('grd_'+email,  []);
  DB.set('res_'+email,  []);
  toast(t('signupSuccess')+' '+name.split(' ')[0]+'!','success');
  doLogin(acc);
}

function handleLogout() {
  clearInterval(chatIv);
  CU = null;
  DB.del('sess_active');
  document.getElementById('main-app').classList.add('hidden');
  document.getElementById('auth-screen').classList.remove('hidden');
  toast(t('logoutSuccess'),'info');
}

function showSignup() {
  document.getElementById('login-card').classList.add('hidden');
  document.getElementById('signup-card').classList.remove('hidden');
}
function showLogin() {
  document.getElementById('signup-card').classList.add('hidden');
  document.getElementById('login-card').classList.remove('hidden');
}

// ===== NAVIGATION =====
function showPage(p) {
  page = p;
  clearInterval(chatIv);
  activeGrpId  = null;
  activeResSub = null;
  document.querySelectorAll('.nav-item').forEach(el=>el.classList.toggle('active',el.getAttribute('data-page')===p));
  const titles = {dashboard:'navDashboard',classes:'navClasses',assignments:'navAssignments',
    groups:'navGroups',discussions:'navDiscussions',gpa:'navGPA',focus:'navFocus',resources:'navResources',about:'navAbout'};
  document.getElementById('page-title').textContent = t(titles[p]||p);
  renderPage(p);
  if (window.innerWidth<=768) document.getElementById('sidebar').classList.remove('mobile-open');
}

function renderPage(p) {
  ({dashboard:rdDashboard,classes:rdClasses,assignments:rdAssign,groups:rdGroups,
    discussions:rdDiscuss,gpa:rdGPA,focus:rdFocus,resources:rdResources,about:rdAbout}[p]||function(){})();
}

function toggleSidebar() {
  const sb=document.getElementById('sidebar');
  window.innerWidth<=768 ? sb.classList.toggle('mobile-open') : sb.classList.toggle('collapsed');
}

// ===== NOTIFICATIONS =====
function toggleNotifications() {
  const urgent = UD.asgn().filter(a=>getRisk(a)!=='safe').length;
  document.getElementById('notif-badge').textContent = urgent||'!';
  document.getElementById('notif-list').innerHTML = [
    {c:'#ff5f6d', title: urgent>0?urgent+' assignment(s) need attention!':'All assignments on track ✅', time:'Just now'},
    {c:'#f5c842', title:'New message in #ai-fundamentals', time:'10 min ago'},
    {c:'#6c63ff', title:'Smart City group progress updated', time:'1 hr ago'},
  ].map(n=>`<div class="notif-item"><div class="notif-dot" style="background:${n.c}"></div>
    <div class="notif-text"><strong>${n.title}</strong><div class="notif-time">${n.time}</div></div></div>`).join('');
  document.getElementById('notif-panel').classList.toggle('hidden');
}

// ===== DASHBOARD =====
function rdDashboard() {
  const h=new Date().getHours();
  const greet=h<12?t('morning'):h<17?t('afternoon'):t('evening');
  const A=UD.asgn();
  const done=A.filter(a=>a.status==='completed').length;
  const pend=A.filter(a=>a.status!=='completed').length;
  const dayName=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'][new Date().getDay()];
  const todayCls=UD.cls().filter(c=>c.day===dayName);
  const stress=Math.min(100,pend*15+A.filter(a=>getRisk(a)==='late').length*25);
  const upcoming=[...A].filter(a=>a.status!=='completed').sort((a,b)=>new Date(a.deadline)-new Date(b.deadline)).slice(0,4);

  set('page-content',`
    <div class="dashboard-greeting">
      <h2>${t('greeting')} ${greet}, ${CU.name.split(' ')[0]}! 👋</h2>
      <p>${new Date().toLocaleDateString(lang==='id'?'id-ID':'en-US',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}</p>
    </div>
    <div class="grid-4 mb-4">
      <div class="stat-card purple"><div class="stat-icon purple">📝</div><div class="stat-value">${A.length}</div><div class="stat-label">${t('totalAssignments')}</div></div>
      <div class="stat-card green"><div class="stat-icon green">✅</div><div class="stat-value">${done}</div><div class="stat-label">${t('completedTasks')}</div></div>
      <div class="stat-card gold"><div class="stat-icon gold">⏳</div><div class="stat-value">${pend}</div><div class="stat-label">${t('pendingTasks')}</div></div>
      <div class="stat-card red"><div class="stat-icon red">🔥</div><div class="stat-value">${stress}%</div><div class="stat-label">${t('stressLevel')}</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-header"><div class="card-title">📅 ${t('upcomingDeadlines')}</div></div>
        ${upcoming.length?upcoming.map(a=>{
          const r=getRisk(a); const dl=Math.ceil((new Date(a.deadline)-new Date())/86400000);
          return `<div class="deadline-item">
            <div class="deadline-dot" style="background:${r==='late'?'var(--red)':r==='at-risk'?'var(--orange)':'var(--green)'}"></div>
            <div class="deadline-info"><div class="deadline-title">${a.title}</div>
            <div class="deadline-sub">${a.subject} • ${dl<0?(lang==='id'?'Sudah lewat':'Overdue'):dl===0?(lang==='id'?'Hari ini':'Today'):dl+(lang==='id'?' hari lagi':' days left')}</div></div>
            <span class="risk-indicator ${r}">${t(r==='at-risk'?'atRisk':r)}</span>
          </div>`;
        }).join(''):`<div class="empty-state"><div class="empty-state-icon">🎉</div><p>${lang==='id'?'Tidak ada deadline':'No upcoming deadlines!'}</p></div>`}
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">🏫 ${t('todaySchedule')}</div></div>
        ${todayCls.length?todayCls.map(c=>`
          <div class="class-pill" style="border-left-color:${c.color}">
            <div class="class-name">${c.name}</div>
            <div class="class-detail">🕐 ${c.time} • 📍 ${c.location} • 👤 ${c.lecturer}</div>
          </div>`).join(''):`<div class="empty-state"><div class="empty-state-icon">📚</div><p>${lang==='id'?'Tidak ada kelas hari ini':'No classes today'}</p></div>`}
      </div>
    </div>
    ${A.length?`<div class="card mt-4">
      <div class="card-header"><div class="card-title">📊 ${t('taskProgress')}</div></div>
      ${A.slice(0,5).map(a=>`
        <div style="margin-bottom:16px">
          <div class="progress-label"><span>${a.title}</span><span>${a.progress}%</span></div>
          <div class="progress-bar"><div class="progress-fill ${a.progress===100?'green':getRisk(a)==='late'?'red':''}" style="width:${a.progress}%"></div></div>
        </div>`).join('')}
    </div>`:``}`);
}

// ===== ASSIGNMENTS =====
function getRisk(a) {
  if (a.status==='completed') return 'safe';
  const dl=Math.ceil((new Date(a.deadline)-new Date())/86400000);
  const rem=100-a.progress;
  if (dl<0) return 'late';
  if (dl<=2&&rem>50) return 'at-risk';
  if (dl<=5&&rem>80) return 'at-risk';
  return 'safe';
}
function getSug(a) {
  const r=getRisk(a);
  if (r==='late')    return lang==='id'?'Segera selesaikan! Minta perpanjangan jika perlu.':'Submit ASAP! Request extension if needed.';
  if (r==='at-risk') return lang==='id'?'Fokus pada ini sekarang!':'Focus on this now to avoid being late!';
  return lang==='id'?'On track! Lanjutkan kerja bagus.':'On track! Keep up the great work.';
}

function rdAssign() {
  const all=UD.asgn();
  const show=aFilter==='all'?all:all.filter(a=>a.status===aFilter||a.priority===aFilter);
  set('page-content',`
    <div class="section-header"><div class="section-title">📝 ${t('navAssignments')}</div>
      <button class="btn-sm btn-accent" onclick="showAddAsgn()">${t('addAssignment')}</button></div>
    <div class="filter-bar">
      ${['all','not-started','in-progress','completed','high','medium','low'].map(f=>`
        <button class="filter-btn ${aFilter===f?'active':''}" onclick="setAF('${f}')">${t(f==='all'?'allStatus':f==='not-started'?'notStarted':f==='in-progress'?'inProgress':f==='completed'?'completed':f==='high'?'highPriority':f==='medium'?'mediumPriority':'lowPriority')}</button>`).join('')}
    </div>
    ${show.length?show.map(a=>{
      const r=getRisk(a); const dl=Math.ceil((new Date(a.deadline)-new Date())/86400000);
      return `<div class="assignment-card ${a.priority}">
        <div class="assignment-top">
          <div class="assignment-title">${a.title}</div>
          <div style="display:flex;gap:8px">
            <span class="risk-indicator ${r}">${t(r==='at-risk'?'atRisk':r)}</span>
            <span class="badge badge-${a.priority==='high'?'red':a.priority==='medium'?'orange':'green'}">${t(a.priority+'Priority')}</span>
          </div>
        </div>
        <div class="assignment-meta">
          <span>📚 ${a.subject}</span>
          <span>📅 ${dl<0?(lang==='id'?'Sudah lewat':'Overdue'):dl===0?(lang==='id'?'Hari ini':'Today'):dl+(lang==='id'?' hari lagi':' days left')}</span>
          <span>⏱️ ~${a.estTime}h</span>
          <span class="badge badge-${a.status==='completed'?'green':a.status==='in-progress'?'purple':'orange'}">${t(a.status==='not-started'?'notStarted':a.status==='in-progress'?'inProgress':'completed')}</span>
        </div>
        <div class="progress-label"><span>${t('progress')}</span><span>${a.progress}%</span></div>
        <div class="progress-bar" style="margin-bottom:10px"><div class="progress-fill ${a.progress===100?'green':r==='late'||r==='at-risk'?'red':''}" style="width:${a.progress}%"></div></div>
        <div style="font-size:12px;color:var(--text-secondary);margin-bottom:12px">💡 ${getSug(a)}</div>
        <div class="item-actions">
          <button class="btn-sm btn-outline" onclick="editAsgn(${a.id})">${t('edit')}</button>
          <button class="btn-sm btn-danger" onclick="delAsgn(${a.id})">${t('delete')}</button>
          ${a.progress<100?`<button class="btn-sm btn-accent" onclick="bumpAsgn(${a.id})">+10%</button>`:''}
        </div>
      </div>`;
    }).join(''):`<div class="empty-state"><div class="empty-state-icon">📋</div><h3>${t('noAssignments')}</h3><p>${t('noAssignmentsMsg')}</p></div>`}`);
}

function setAF(f) { aFilter=f; rdAssign(); }

function showAddAsgn() {
  modal(t('addAssignment'),`
    <div class="form-group"><label>${t('subject')} *</label><input type="text" id="m-s" placeholder="e.g. Data Science"/></div>
    <div class="form-group"><label>${t('navAssignments')} *</label><input type="text" id="m-t" placeholder="Assignment title"/></div>
    <div class="form-group"><label>${t('deadline')} *</label><input type="date" id="m-d" value="${daysAdd(3)}"/></div>
    <div class="form-group"><label>${t('priority')}</label>
      <select id="m-p"><option value="high">${t('highPriority')}</option><option value="medium" selected>${t('mediumPriority')}</option><option value="low">${t('lowPriority')}</option></select></div>
    <div class="form-group"><label>${t('estimatedTime')}</label><input type="number" id="m-e" value="4" min="1"/></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="saveAsgn()">${t('save')}</button>
    </div>`);
}
function saveAsgn() {
  const s=val('m-s'),ti=val('m-t'),d=val('m-d');
  if(!s||!ti||!d){toast(t('fillRequired'),'error');return;}
  const list=UD.asgn();
  list.push({id:Date.now(),title:ti,subject:s,deadline:d,priority:val('m-p'),progress:0,estTime:parseInt(val('m-e'))||3,status:'not-started'});
  UD.setAsgn(list); closeModal(); toast(t('assignmentAdded'),'success'); rdAssign();
}
function editAsgn(id) {
  const a=UD.asgn().find(x=>x.id===id); if(!a) return;
  modal(t('edit'),`
    <div class="form-group"><label>${t('subject')}</label><input type="text" id="e-s" value="${a.subject}"/></div>
    <div class="form-group"><label>${t('navAssignments')}</label><input type="text" id="e-t" value="${a.title}"/></div>
    <div class="form-group"><label>${t('deadline')}</label><input type="date" id="e-d" value="${a.deadline}"/></div>
    <div class="form-group"><label>${t('priority')}</label>
      <select id="e-p"><option value="high" ${a.priority==='high'?'selected':''}>${t('highPriority')}</option><option value="medium" ${a.priority==='medium'?'selected':''}>${t('mediumPriority')}</option><option value="low" ${a.priority==='low'?'selected':''}>${t('lowPriority')}</option></select></div>
    <div class="form-group"><label>${t('progress')} (%)</label><input type="number" id="e-pr" value="${a.progress}" min="0" max="100"/></div>
    <div class="form-group"><label>${t('status')}</label>
      <select id="e-st"><option value="not-started" ${a.status==='not-started'?'selected':''}>${t('notStarted')}</option><option value="in-progress" ${a.status==='in-progress'?'selected':''}>${t('inProgress')}</option><option value="completed" ${a.status==='completed'?'selected':''}>${t('completed')}</option></select></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="updAsgn(${id})">${t('save')}</button>
    </div>`);
}
function updAsgn(id) {
  const list=UD.asgn(); const a=list.find(x=>x.id===id); if(!a) return;
  a.subject=val('e-s'); a.title=val('e-t'); a.deadline=val('e-d');
  a.priority=val('e-p'); a.progress=parseInt(val('e-pr'))||0; a.status=val('e-st');
  if(a.progress===100) a.status='completed';
  UD.setAsgn(list); closeModal(); toast(t('save')+'!','success'); rdAssign();
}
function delAsgn(id) { UD.setAsgn(UD.asgn().filter(a=>a.id!==id)); toast(t('delete')+'!','info'); rdAssign(); }
function bumpAsgn(id) {
  const list=UD.asgn(); const a=list.find(x=>x.id===id); if(!a) return;
  a.progress=Math.min(100,a.progress+10); if(a.progress===100) a.status='completed';
  UD.setAsgn(list); rdAssign();
}

// ===== CLASSES =====
function rdClasses() {
  const days=['monday','tuesday','wednesday','thursday','friday'];
  const hours=['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00'];
  const C=UD.cls();
  set('page-content',`
    <div class="section-header"><div class="section-title">🏫 ${t('navClasses')}</div>
      <button class="btn-sm btn-accent" onclick="showAddCls()">${t('addClass')}</button></div>
    <div class="card mb-4">
      <div class="card-header"><div class="card-title">📅 ${lang==='id'?'Jadwal Mingguan':'Weekly Timetable'}</div></div>
      <div class="timetable"><div class="timetable-grid">
        <div class="timetable-header"></div>
        ${days.map(d=>`<div class="timetable-header">${t(d)}</div>`).join('')}
        ${hours.map(h=>`<div class="timetable-time">${h}</div>${days.map(d=>{
          const cls=C.find(c=>c.day===d&&c.time===h);
          return `<div class="timetable-cell">${cls?`<div class="timetable-class" style="background:${cls.color}22;border-left:3px solid ${cls.color}"><div class="class-label" style="color:${cls.color}">${cls.name}</div><div class="class-loc">${cls.location}</div></div>`:''}</div>`;
        }).join('')}`).join('')}
      </div></div>
    </div>
    ${C.length?C.map(c=>`
      <div class="item-row">
        <div class="item-icon" style="background:${c.color}22;color:${c.color}">📚</div>
        <div class="item-info"><div class="item-title">${c.name}</div><div class="item-meta">👤 ${c.lecturer} • 📍 ${c.location} • 🗓️ ${t(c.day)} ${c.time}</div></div>
        <button class="btn-sm btn-danger" onclick="delCls(${c.id})">${t('delete')}</button>
      </div>`).join(''):`<div class="empty-state"><div class="empty-state-icon">📚</div><h3>${t('noClasses')}</h3><p>${t('noClassesMsg')}</p></div>`}`);
}
function showAddCls() {
  modal(t('addClass'),`
    <div class="form-group"><label>${t('className')} *</label><input type="text" id="cn" placeholder="e.g. Database Systems"/></div>
    <div class="form-group"><label>${t('lecturer')} *</label><input type="text" id="cl" placeholder="Dr. ..."/></div>
    <div class="form-group"><label>${t('day')}</label>
      <select id="cd">${['monday','tuesday','wednesday','thursday','friday'].map(d=>`<option value="${d}">${t(d)}</option>`).join('')}</select></div>
    <div class="form-group"><label>${t('time')}</label>
      <select id="ct">${['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00'].map(h=>`<option>${h}</option>`).join('')}</select></div>
    <div class="form-group"><label>${t('location')}</label><input type="text" id="cv" placeholder="Room A101"/></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="saveCls()">${t('save')}</button>
    </div>`);
}
function saveCls() {
  const n=val('cn'),l=val('cl');
  if(!n||!l){toast(t('fillRequired'),'error');return;}
  const colors=['#6c63ff','#f5c842','#2dd4a0','#ff9f43','#ff5f6d','#3b82f6'];
  const list=UD.cls();
  list.push({id:Date.now(),name:n,lecturer:l,time:val('ct'),day:val('cd'),location:val('cv')||'TBA',color:colors[list.length%colors.length]});
  UD.setCls(list); closeModal(); toast(t('classAdded'),'success'); rdClasses();
}
function delCls(id){ UD.setCls(UD.cls().filter(c=>c.id!==id)); rdClasses(); }

// ===== GROUPS (SHARED — all users can join) =====
function rdGroups() {
  if (activeGrpId) { rdGroupDetail(activeGrpId); return; }
  const G=DB.get('groups')||[];
  set('page-content',`
    <div class="section-header"><div class="section-title">👥 ${t('navGroups')}</div>
      <button class="btn-sm btn-accent" onclick="showCreateGrp()">${t('createGroup')}</button></div>
    <p class="text-muted mb-4">${lang==='id'?'Semua pengguna terdaftar dapat bergabung dengan grup yang ada dan berkolaborasi bersama.':'All registered users can join existing groups and collaborate together.'}</p>
    ${G.length?G.map(g=>{
      const isMem=g.members.includes(CU.email);
      const mNames=g.members.map(e=>{const a=(DB.get('accounts')||[]).find(x=>x.email===e);return a?a.name.split(' ')[0]:e;});
      return `<div class="card mb-4">
        <div class="card-header"><div class="card-title">🚀 ${g.name}</div>
          <span class="badge badge-${isMem?'green':'purple'}">${isMem?(lang==='id'?'Anggota':'Member'):(g.members.length+' '+t('members'))}</span></div>
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:14px">${g.description||''}</p>
        <div style="display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap;align-items:center">
          ${g.members.slice(0,5).map((e,i)=>{const a=(DB.get('accounts')||[]).find(x=>x.email===e);const n=a?a.name:'?';
            return `<div class="user-avatar" style="width:28px;height:28px;font-size:11px;background:${['#6c63ff','#f5c842','#2dd4a0','#ff9f43','#ff5f6d'][i%5]}" title="${n}">${n[0]}</div>`;
          }).join('')}
          <span style="font-size:12px;color:var(--text-secondary)">${mNames.join(', ')}</span>
        </div>
        <div class="progress-label"><span>${t('progress')}</span><span>${g.progress}%</span></div>
        <div class="progress-bar" style="margin-bottom:12px"><div class="progress-fill" style="width:${g.progress}%"></div></div>
        <div style="font-size:13px;color:var(--text-secondary);margin-bottom:14px">📅 ${g.deadline}</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn-sm btn-accent" onclick="openGrp(${g.id})">${t('openGroup')}</button>
          ${isMem?`<button class="btn-sm btn-danger" onclick="leaveGrp(${g.id})">${t('leaveGroup')}</button>`
                 :`<button class="btn-sm btn-outline" onclick="joinGrp(${g.id})">${t('joinGroup')}</button>`}
        </div>
      </div>`;
    }).join(''):`<div class="empty-state"><div class="empty-state-icon">👥</div><h3>${t('noGroups')}</h3><p>${t('noGroupsMsg')}</p></div>`}`);
}

function openGrp(id){ activeGrpId=id; activeGrpTab='info'; rdGroups(); }

function rdGroupDetail(id) {
  const G=DB.get('groups')||[]; const g=G.find(x=>x.id===id);
  if(!g){activeGrpId=null;rdGroups();return;}
  const isMem=g.members.includes(CU.email);
  const msgs=DB.get('gmsg_'+id)||[];

  set('page-content',`
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
      <button class="btn-sm btn-outline" onclick="activeGrpId=null;rdGroups()">${t('back')}</button>
      <div class="section-title" style="margin:0">🚀 ${g.name}</div>
      ${isMem?`<span class="badge badge-green">${lang==='id'?'Anggota':'Member'}</span>`:`<button class="btn-sm btn-accent" onclick="joinGrp(${id})">${t('joinGroup')}</button>`}
    </div>
    <div style="display:flex;gap:8px;margin-bottom:20px;flex-wrap:wrap">
      ${[['info',t('groupInfo')],['tasks',t('tasks')],['chat',t('groupChat')]].map(([k,lb])=>
        `<button class="filter-btn ${activeGrpTab===k?'active':''}" onclick="setGrpTab('${k}',${id})">${lb}</button>`).join('')}
    </div>

    ${activeGrpTab==='info'?`
      <div class="card mb-4">
        <p style="font-size:14px;color:var(--text-secondary);margin-bottom:16px">${g.description}</p>
        <div class="progress-label"><span>${t('progress')}</span><span id="gpv">${g.progress}%</span></div>
        <div class="progress-bar" style="margin-bottom:${isMem?'8px':'16px'}"><div class="progress-fill" id="gpb" style="width:${g.progress}%"></div></div>
        ${isMem?`<input type="range" min="0" max="100" value="${g.progress}" style="width:100%;accent-color:var(--accent);margin-bottom:16px"
          oninput="document.getElementById('gpv').textContent=this.value+'%';document.getElementById('gpb').style.width=this.value+'%'"
          onchange="saveGrpProg(${id},this.value)"/>`:''}
        <div style="font-size:13px;color:var(--text-secondary);margin-bottom:16px">📅 ${t('deadline')}: ${g.deadline}</div>
        <div class="card-title" style="margin-bottom:10px">👥 ${t('members')} (${g.members.length})</div>
        ${g.members.map(email=>{
          const a=(DB.get('accounts')||[]).find(x=>x.email===email); const n=a?a.name:email;
          return `<div class="item-row" style="padding:8px 12px">
            <div class="user-avatar" style="width:32px;height:32px;font-size:13px">${n[0]}</div>
            <div class="item-info"><div class="item-title" style="font-size:13px">${n}</div><div class="item-meta">${email}</div></div>
            ${email===CU.email?`<span class="badge badge-purple">You</span>`:''}
          </div>`;
        }).join('')}
        ${isMem?`<button class="btn-sm btn-danger" style="margin-top:12px" onclick="leaveGrp(${id})">${t('leaveGroup')}</button>`:''}
      </div>`:``}

    ${activeGrpTab==='tasks'?`
      <div class="card">
        <div class="card-header"><div class="card-title">✅ ${t('tasks')}</div>
          ${isMem?`<button class="btn-sm btn-accent" onclick="showAddGrpTask(${id})">${t('addTask')}</button>`:''}
        </div>
        ${(g.tasks||[]).length?(g.tasks||[]).map(task=>`
          <div class="item-row" style="padding:10px 14px">
            ${isMem?`<div onclick="toggleGrpTask(${id},${task.id})" style="cursor:pointer;width:20px;height:20px;border-radius:5px;border:2px solid ${task.done?'var(--green)':'var(--border-hover)'};background:${task.done?'var(--green)':'transparent'};display:flex;align-items:center;justify-content:center;color:white;font-size:12px;flex-shrink:0">${task.done?'✓':''}</div>`
            :`<div style="width:20px;height:20px;border-radius:5px;border:2px solid var(--border-hover);flex-shrink:0"></div>`}
            <div class="item-info">
              <div style="font-size:14px;font-weight:500;text-decoration:${task.done?'line-through':''};color:${task.done?'var(--text-muted)':'var(--text-primary)'}">${task.title}</div>
              ${task.assignedTo?`<div style="font-size:12px;color:var(--text-secondary)">👤 ${task.assignedTo}</div>`:''}
            </div>
            ${isMem?`<button class="btn-sm btn-danger" style="padding:3px 8px;font-size:11px" onclick="delGrpTask(${id},${task.id})">×</button>`:''}
          </div>`).join('')
        :`<div class="empty-state" style="padding:30px 0"><p>${lang==='id'?'Belum ada tugas':'No tasks yet'}</p></div>`}
      </div>`:``}

    ${activeGrpTab==='chat'?`
      <div class="card">
        <div class="card-header"><div class="card-title">💬 ${t('groupChat')}</div>
          <span style="font-size:12px;color:var(--text-secondary)">${g.name}</span></div>
        <div id="grp-chat" style="height:320px;overflow-y:auto;padding:10px 0">
          ${msgs.length?msgs.map(m=>`
            <div class="chat-msg">
              <div class="chat-avatar" style="background:${m.color}22;color:${m.color}">${m.av}</div>
              <div class="chat-content"><div class="chat-meta"><span>${m.user}</span>${m.time}</div><p>${m.text}</p></div>
            </div>`).join('')
          :`<div class="empty-state" style="padding:40px 0"><div style="font-size:36px">💬</div><p>${t('noMessages')}</p></div>`}
        </div>
        ${isMem?`<div class="chat-input-area" style="margin-top:12px">
          <input class="chat-input" id="gi" placeholder="${t('typeMessage')}" onkeypress="if(event.key==='Enter')sendGrpMsg(${id})"/>
          <button class="chat-send-btn" onclick="sendGrpMsg(${id})">→</button>
        </div>`:`<p style="text-align:center;color:var(--text-muted);font-size:13px;margin-top:12px">${lang==='id'?'Bergabunglah untuk mengirim pesan':'Join the group to send messages'}</p>`}
      </div>`:``}`);
  setTimeout(()=>{const el=document.getElementById('grp-chat');if(el)el.scrollTop=el.scrollHeight;},80);
}

function setGrpTab(tab,id){activeGrpTab=tab;rdGroupDetail(id);}
function joinGrp(id){
  const G=DB.get('groups')||[];const g=G.find(x=>x.id===id);if(!g)return;
  if(!g.members.includes(CU.email)){g.members.push(CU.email);DB.set('groups',G);}
  toast(t('joinedGroup'),'success'); activeGrpId=id; rdGroups();
}
function leaveGrp(id){
  const G=DB.get('groups')||[];const g=G.find(x=>x.id===id);if(!g)return;
  g.members=g.members.filter(e=>e!==CU.email);DB.set('groups',G);
  toast(t('leftGroup'),'info');activeGrpId=null;rdGroups();
}
function saveGrpProg(id,v){
  const G=DB.get('groups')||[];const g=G.find(x=>x.id===id);if(g){g.progress=parseInt(v);DB.set('groups',G);}
}
function showAddGrpTask(id){
  const g=(DB.get('groups')||[]).find(x=>x.id===id);
  const opts=(g?.members||[]).map(e=>{const a=(DB.get('accounts')||[]).find(x=>x.email===e);return `<option value="${a?a.name:e}">${a?a.name:e}</option>`;}).join('');
  modal(t('addTask'),`
    <div class="form-group"><label>${t('taskTitle')} *</label><input type="text" id="gtt" placeholder="Task description"/></div>
    <div class="form-group"><label>${t('assignTo')}</label>
      <select id="gta"><option value="">${lang==='id'?'— Pilih anggota —':'— Select member —'}</option>${opts}</select></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="saveGrpTask(${id})">${t('save')}</button>
    </div>`);
}
function saveGrpTask(id){
  const ti=val('gtt');if(!ti){toast(t('fillRequired'),'error');return;}
  const G=DB.get('groups')||[];const g=G.find(x=>x.id===id);if(!g)return;
  if(!g.tasks)g.tasks=[];
  g.tasks.push({id:Date.now(),title:ti,assignedTo:val('gta'),done:false});
  DB.set('groups',G);closeModal();rdGroupDetail(id);
}
function toggleGrpTask(gid,tid){
  const G=DB.get('groups')||[];const g=G.find(x=>x.id===gid);if(!g)return;
  const task=g.tasks.find(t=>t.id===tid);if(!task)return;
  task.done=!task.done;DB.set('groups',G);rdGroupDetail(gid);
}
function delGrpTask(gid,tid){
  const G=DB.get('groups')||[];const g=G.find(x=>x.id===gid);if(!g)return;
  g.tasks=g.tasks.filter(t=>t.id!==tid);DB.set('groups',G);rdGroupDetail(gid);
}
function sendGrpMsg(id){
  const input=document.getElementById('gi');if(!input)return;
  const text=input.value.trim();if(!text)return;
  const msgs=DB.get('gmsg_'+id)||[];
  const colors=['#6c63ff','#f5c842','#2dd4a0','#ff9f43','#ff5f6d'];
  msgs.push({user:CU.name,av:CU.name[0],color:colors[CU.email.charCodeAt(0)%5],text,time:nowTime()});
  DB.set('gmsg_'+id,msgs);input.value='';rdGroupDetail(id);
}
function showCreateGrp(){
  modal(t('createGroup'),`
    <div class="form-group"><label>${t('projectName')} *</label><input type="text" id="gn" placeholder="e.g. City Data Analysis"/></div>
    <div class="form-group"><label>${t('description')}</label><textarea id="gd" placeholder="${lang==='id'?'Deskripsi proyek...':'Project description...'}"></textarea></div>
    <div class="form-group"><label>${t('dueDate')}</label><input type="date" id="gdl" value="${daysAdd(14)}"/></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="saveGrp()">${t('save')}</button>
    </div>`);
}
function saveGrp(){
  const n=val('gn');if(!n){toast(t('fillRequired'),'error');return;}
  const G=DB.get('groups')||[];
  G.push({id:Date.now(),name:n,description:val('gd'),members:[CU.email],deadline:val('gdl'),progress:0,tasks:[]});
  DB.set('groups',G);closeModal();toast(t('groupCreated'),'success');rdGroups();
}

// ===== DISCUSSIONS (SHARED CHANNELS) =====
function rdDiscuss(){
  const channels=DB.get('channels')||[];
  const ch=channels.find(c=>c.id===activeCh)||channels[0];
  const msgs=DB.get('msg_'+(ch?.id||1))||[];
  set('page-content',`
    <div class="section-header"><div class="section-title">💬 ${t('navDiscussions')}</div></div>
    <p class="text-muted" style="margin-bottom:20px">${lang==='id'?'Saluran bersama — semua pengguna dapat membaca dan mengirim pesan di semua saluran.':'Shared channels — all registered users can read and send messages here.'}</p>
    <div class="grid-2" style="align-items:start">
      <div class="card">
        <div class="card-header"><div class="card-title">${lang==='id'?'Saluran':'Channels'}</div>
          <button class="btn-sm btn-accent" onclick="showAddCh()">${t('newChannel')}</button></div>
        ${channels.map(c=>`
          <div class="channel-item ${c.id===activeCh?'active':''}" onclick="switchCh(${c.id})">
            <span class="channel-hash">#</span>
            <div><div style="font-size:14px;font-weight:500">${c.name}</div>
            <div style="font-size:11px;color:var(--text-muted)">${c.subject}</div></div>
          </div>`).join('')}
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title"># ${ch?.name||'general'}</div>
          <span style="font-size:12px;color:var(--text-secondary)">${ch?.subject||''}</span></div>
        <div id="ch-msgs" style="height:340px;overflow-y:auto;padding-bottom:8px">
          ${msgs.length?msgs.map(m=>`
            <div class="chat-msg">
              <div class="chat-avatar" style="background:${m.color}22;color:${m.color}">${m.av}</div>
              <div class="chat-content"><div class="chat-meta"><span>${m.user}</span>${m.time}</div><p>${m.text}</p></div>
            </div>`).join('')
          :`<div class="empty-state" style="padding:40px 0"><div style="font-size:36px">💬</div><p>${t('noMessages')}</p></div>`}
        </div>
        <div class="chat-input-area" style="margin-top:12px">
          <input class="chat-input" id="ch-in" placeholder="${t('typeMessage')}" onkeypress="if(event.key==='Enter')sendChMsg()"/>
          <button class="chat-send-btn" onclick="sendChMsg()">→</button>
        </div>
      </div>
    </div>`);
  setTimeout(()=>{const el=document.getElementById('ch-msgs');if(el)el.scrollTop=el.scrollHeight;},80);
  clearInterval(chatIv);
  chatIv=setInterval(()=>{
    if(page!=='discussions') return;
    const el=document.getElementById('ch-msgs'); if(!el) return;
    const atBot=el.scrollTop+el.clientHeight>=el.scrollHeight-20;
    const m2=DB.get('msg_'+activeCh)||[];
    el.innerHTML=m2.length?m2.map(m=>`<div class="chat-msg"><div class="chat-avatar" style="background:${m.color}22;color:${m.color}">${m.av}</div><div class="chat-content"><div class="chat-meta"><span>${m.user}</span>${m.time}</div><p>${m.text}</p></div></div>`).join(''):`<div class="empty-state" style="padding:40px 0"><p>${t('noMessages')}</p></div>`;
    if(atBot) el.scrollTop=el.scrollHeight;
  },2500);
}
function switchCh(id){activeCh=id;clearInterval(chatIv);rdDiscuss();}
function sendChMsg(){
  const input=document.getElementById('ch-in'); if(!input) return;
  const text=input.value.trim(); if(!text) return;
  const msgs=DB.get('msg_'+activeCh)||[];
  const colors=['#6c63ff','#f5c842','#2dd4a0','#ff9f43','#ff5f6d'];
  msgs.push({user:CU.name,av:CU.name[0],color:colors[CU.email.charCodeAt(0)%5],text,time:nowTime()});
  DB.set('msg_'+activeCh,msgs); input.value=''; rdDiscuss();
}
function showAddCh(){
  modal(t('newChannel'),`
    <div class="form-group"><label>${lang==='id'?'Nama Saluran':'Channel Name'} *</label><input type="text" id="chn" placeholder="my-channel"/></div>
    <div class="form-group"><label>${t('subject')}</label><input type="text" id="chs" placeholder="Subject name"/></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="saveCh()">${t('save')}</button>
    </div>`);
}
function saveCh(){
  const n=val('chn').replace(/\s+/g,'-').toLowerCase(); if(!n) return;
  const C=DB.get('channels')||[]; const nid=Date.now();
  C.push({id:nid,name:n,subject:val('chs')});
  DB.set('channels',C); closeModal(); activeCh=nid; rdDiscuss();
}

// ===== GPA =====
function gp(g){if(g>=90)return 4.0;if(g>=85)return 3.7;if(g>=80)return 3.3;if(g>=75)return 3.0;if(g>=70)return 2.7;if(g>=65)return 2.3;if(g>=60)return 2.0;return 0;}
function calcGPA(grades){
  if(!grades.length)return '0.00';
  let p=0,c=0; grades.forEach(g=>{p+=gp(g.grade)*g.credits;c+=g.credits;});
  return c?(p/c).toFixed(2):'0.00';
}
function rdGPA(){
  const grades=UD.grd(); const gpa=calcGPA(grades);
  const tg=UD.tgpa(); const tc=grades.reduce((s,g)=>s+g.credits,0);
  set('page-content',`
    <div class="section-header"><div class="section-title">📊 ${t('navGPA')}</div>
      <button class="btn-sm btn-accent" onclick="showAddGrd()">${t('addSubject')}</button></div>
    <div class="grid-2">
      <div class="card" style="text-align:center;padding:40px 24px">
        <div style="font-size:12px;color:var(--text-secondary);letter-spacing:2px;margin-bottom:12px">${t('currentGPA').toUpperCase()}</div>
        <div class="gpa-big">${gpa}</div>
        <div style="font-size:13px;color:var(--text-secondary);margin-top:10px">${tc} ${lang==='id'?'SKS terdaftar':'credits enrolled'}</div>
        <div style="margin-top:24px">
          <div style="font-size:13px;color:var(--text-secondary);margin-bottom:8px">${t('targetGPA')}</div>
          <input type="number" value="${tg}" min="0" max="4" step="0.01"
            style="width:100px;text-align:center;padding:10px;background:var(--bg-secondary);border:1px solid var(--border);border-radius:8px;color:var(--text-primary);font-size:18px;font-family:var(--font-display);font-weight:700"
            onchange="UD.setTgpa(parseFloat(this.value)||3.5);rdGPA()"/>
          <div style="font-size:12px;margin-top:10px;font-weight:600;color:${parseFloat(gpa)>=tg?'var(--green)':'var(--orange)'}">
            ${parseFloat(gpa)>=tg?'✅ '+(lang==='id'?'Target tercapai!':'Target achieved!'):'📈 '+(lang==='id'?`Target IPK: ${tg}`:`Target GPA: ${tg}`)}</div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">📈 ${lang==='id'?'Rincian Nilai':'Subject Breakdown'}</div></div>
        ${grades.map(g=>`
          <div class="grade-row">
            <div class="grade-subject">${g.subject}</div>
            <input class="grade-input" type="number" value="${g.grade}" min="0" max="100" onchange="updGrd(${g.id},this.value)"/>
            <div style="font-size:11px;color:var(--text-muted)">${g.credits}SKS</div>
            <div class="grade-gpa" style="color:${gp(g.grade)>=3.5?'var(--green)':gp(g.grade)>=2.5?'var(--gold)':'var(--red)'}">${gp(g.grade).toFixed(1)}</div>
            <button class="btn-sm btn-danger" style="padding:3px 8px;font-size:11px" onclick="delGrd(${g.id})">×</button>
          </div>`).join('')}
        ${!grades.length?`<div class="empty-state"><div class="empty-state-icon">📊</div><p>${lang==='id'?'Belum ada data nilai':'No grades yet'}</p></div>`:''}
      </div>
    </div>`);
}
function showAddGrd(){
  modal(t('addSubject'),`
    <div class="form-group"><label>${t('subject')} *</label><input type="text" id="gs" placeholder="Subject name"/></div>
    <div class="form-group"><label>${t('grade')} (0-100) *</label><input type="number" id="gg" placeholder="85" min="0" max="100"/></div>
    <div class="form-group"><label>${t('credits')}</label><input type="number" id="gc" placeholder="3" min="1" max="6" value="3"/></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="saveGrd()">${t('save')}</button>
    </div>`);
}
function saveGrd(){
  const s=val('gs');if(!s){toast(t('fillRequired'),'error');return;}
  const list=UD.grd();list.push({id:Date.now(),subject:s,grade:parseInt(val('gg'))||0,credits:parseInt(val('gc'))||3});
  UD.setGrd(list);closeModal();toast(t('save')+'!','success');rdGPA();
}
function updGrd(id,v){const l=UD.grd();const g=l.find(x=>x.id===id);if(g){g.grade=parseInt(v)||0;UD.setGrd(l);rdGPA();}}
function delGrd(id){UD.setGrd(UD.grd().filter(g=>g.id!==id));rdGPA();}

// ===== FOCUS MODE =====
const TMODES={work:25*60,short:5*60,long:15*60};
let TS={mode:'work',rem:25*60,running:false,iv:null};
function rdFocus(){
  const pct=((TMODES[TS.mode]-TS.rem)/TMODES[TS.mode])*100;
  const deg=(pct/100)*360;
  const S=UD.sess();
  set('page-content',`
    <div class="section-header"><div class="section-title">⏱️ ${t('focusTimer')}</div></div>
    <div class="grid-2" style="align-items:start">
      <div class="card">
        <div style="display:flex;gap:8px;justify-content:center;margin-bottom:24px;flex-wrap:wrap">
          <button class="timer-mode-btn ${TS.mode==='work'?'active':''}" onclick="setTM('work')">${t('workSession')}</button>
          <button class="timer-mode-btn ${TS.mode==='short'?'active':''}" onclick="setTM('short')">${t('shortBreak')}</button>
          <button class="timer-mode-btn ${TS.mode==='long'?'active':''}" onclick="setTM('long')">${t('longBreak')}</button>
        </div>
        <div class="focus-timer">
          <div class="timer-circle" style="background:conic-gradient(var(--accent) ${deg}deg,var(--bg-hover) ${deg}deg)">
            <div class="timer-display">${fmtT(TS.rem)}</div>
          </div>
          <div class="timer-controls">
            <button class="btn-sm btn-accent" onclick="${TS.running?'pauseT()':'startT()'}">${TS.running?t('pause'):t('start')}</button>
            <button class="btn-sm btn-outline" onclick="resetT()">${t('reset')}</button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><div class="card-title">📋 ${t('sessionHistory')}</div></div>
        ${S.length?[...S].reverse().slice(0,8).map(s=>`
          <div class="session-item">
            <span>${s.type==='work'?'🎯':'☕'} ${s.type==='work'?(lang==='id'?'Sesi Kerja':'Work Session'):(lang==='id'?'Istirahat':'Break')}</span>
            <div style="display:flex;gap:8px;align-items:center">
              <span class="badge badge-${s.type==='work'?'purple':'green'}">${s.dur}m</span>
              <span style="font-size:10px;color:var(--text-muted)">${s.date}</span>
            </div>
          </div>`).join('')
        :`<div class="empty-state" style="padding:30px 0"><p>${t('noSessions')}</p></div>`}
      </div>
    </div>`);
}
function setTM(m){clearInterval(TS.iv);TS={mode:m,rem:TMODES[m],running:false,iv:null};rdFocus();}
function startT(){
  TS.running=true;
  TS.iv=setInterval(()=>{
    TS.rem--;
    if(TS.rem<=0){
      clearInterval(TS.iv);TS.running=false;
      const S=UD.sess();
      S.push({type:TS.mode,dur:TMODES[TS.mode]/60,date:new Date().toLocaleString()});
      UD.setSess(S);TS.rem=TMODES[TS.mode];
      toast(t('sessionComplete'),'success');
    }
    rdFocus();
  },1000);rdFocus();
}
function pauseT(){clearInterval(TS.iv);TS.running=false;rdFocus();}
function resetT(){clearInterval(TS.iv);TS.running=false;TS.rem=TMODES[TS.mode];rdFocus();}
function fmtT(s){return pad(Math.floor(s/60))+':'+pad(s%60);}

// ===== RESOURCES (FULLY WORKING — click opens subject) =====
function rdResources(){
  if(activeResSub){rdSubjRes(activeResSub);return;}
  const R=UD.res(); const C=UD.cls();
  const allSubj=[...new Set([...C.map(c=>c.name),...R.map(r=>r.subject)])];
  set('page-content',`
    <div class="section-header"><div class="section-title">📁 ${t('navResources')}</div>
      <button class="btn-sm btn-accent" onclick="showAddRes('')">${t('addResource')}</button></div>
    <p class="text-muted" style="margin-bottom:20px">${lang==='id'?'Klik kartu mata kuliah di bawah untuk membuka catatan dan tautan.':'Click any subject card below to open its notes and links.'}</p>
    ${allSubj.length?`<div class="grid-3 mb-4">
      ${allSubj.map(s=>{
        const items=R.filter(r=>r.subject===s);
        return `<div class="resource-card" style="cursor:pointer" onclick="openResSub('${encodeURIComponent(s)}')">
          <div class="resource-icon">📚</div>
          <div class="resource-name">${s}</div>
          <div class="resource-count">${items.filter(r=>r.type==='note').length} ${t('notes')} • ${items.filter(r=>r.type==='link').length} ${t('links')}</div>
          <div style="margin-top:12px;font-size:12px;color:var(--accent);font-weight:600">${t('openResource')}</div>
        </div>`;
      }).join('')}
    </div>`:''}
    <div class="card">
      <div class="card-header"><div class="card-title">${t('allResources')} (${R.length})</div></div>
      ${R.length?R.map(r=>`
        <div class="item-row" style="cursor:pointer" onclick="openResSub('${encodeURIComponent(r.subject)}')">
          <div class="item-icon" style="background:${r.type==='note'?'var(--accent-soft)':'var(--green-soft)'};color:${r.type==='note'?'var(--accent)':'var(--green)'}">${r.type==='note'?'📝':'🔗'}</div>
          <div class="item-info"><div class="item-title">${r.title}</div>
            <div class="item-meta">${r.subject} • ${r.type==='link'?r.url:(r.content||'').substring(0,50)+'...'}</div></div>
          <button class="btn-sm btn-danger" style="padding:4px 10px" onclick="event.stopPropagation();delRes(${r.id})">${t('delete')}</button>
        </div>`).join('')
      :`<div class="empty-state"><div class="empty-state-icon">📁</div><h3>${t('noResources')}</h3><p>${t('noResourcesMsg')}</p></div>`}
    </div>`);
}

function openResSub(enc){ activeResSub=decodeURIComponent(enc); rdResources(); }

function rdSubjRes(subj){
  const R=UD.res().filter(r=>r.subject===subj);
  set('page-content',`
    <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px">
      <button class="btn-sm btn-outline" onclick="activeResSub=null;rdResources()">${t('back')}</button>
      <div class="section-title" style="margin:0">📚 ${subj}</div>
    </div>
    <div style="display:flex;gap:10px;margin-bottom:20px;flex-wrap:wrap">
      <button class="btn-sm btn-accent" onclick="showAddRes('${encodeURIComponent(subj)}')">📝 ${lang==='id'?'+ Catatan':'+ Note'}</button>
      <button class="btn-sm btn-outline" onclick="showAddLink('${encodeURIComponent(subj)}')">🔗 ${lang==='id'?'+ Tautan':'+ Link'}</button>
    </div>
    ${R.length?R.map(r=>`
      <div class="card mb-4">
        <div class="card-header">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="font-size:22px">${r.type==='note'?'📝':'🔗'}</span>
            <div class="card-title">${r.title}</div>
          </div>
          <button class="btn-sm btn-danger" onclick="delRes(${r.id})">${t('delete')}</button>
        </div>
        ${r.type==='note'
          ?`<div style="font-size:14px;color:var(--text-secondary);white-space:pre-wrap;line-height:1.8;padding:14px;background:var(--bg-hover);border-radius:8px">${r.content||''}</div>`
          :`<div style="padding:14px;background:var(--bg-hover);border-radius:8px">
              ${r.desc?`<div style="font-size:13px;color:var(--text-secondary);margin-bottom:10px">${r.desc}</div>`:''}
              <a href="${r.url}" target="_blank" rel="noopener" style="color:var(--accent);font-size:14px;word-break:break-all">🔗 ${r.url}</a>
            </div>`}
      </div>`).join('')
    :`<div class="empty-state"><div class="empty-state-icon">📁</div><h3>${t('noResources')}</h3><p>${lang==='id'?'Tambahkan catatan atau tautan di atas.':'Add a note or link using the buttons above.'}</p></div>`}`);
}

function showAddRes(enc){
  const s=enc?decodeURIComponent(enc):'';
  modal(lang==='id'?'+ Tambah Catatan':'+ Add Note',`
    <div class="form-group"><label>${t('subject')} *</label><input type="text" id="rs" value="${s}" placeholder="Subject name"/></div>
    <div class="form-group"><label>${lang==='id'?'Judul':'Title'} *</label><input type="text" id="rt" placeholder="${lang==='id'?'Judul catatan':'Note title'}"/></div>
    <div class="form-group"><label>${lang==='id'?'Isi Catatan':'Note Content'}</label>
      <textarea id="rc" rows="5" placeholder="${lang==='id'?'Tulis catatan di sini...':'Write your notes here...'}"></textarea></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="saveRes('note')">${t('save')}</button>
    </div>`);
}
function showAddLink(enc){
  const s=enc?decodeURIComponent(enc):'';
  modal(lang==='id'?'+ Tambah Tautan':'+ Add Link',`
    <div class="form-group"><label>${t('subject')} *</label><input type="text" id="rs" value="${s}" placeholder="Subject name"/></div>
    <div class="form-group"><label>${lang==='id'?'Judul Tautan':'Link Title'} *</label><input type="text" id="rt" placeholder="e.g. SQL Tutorial"/></div>
    <div class="form-group"><label>URL *</label><input type="url" id="ru" placeholder="https://..."/></div>
    <div class="form-group"><label>${lang==='id'?'Deskripsi':'Description'}</label><input type="text" id="rd" placeholder="${lang==='id'?'Deskripsi singkat':'Short description'}"/></div>
    <div class="modal-actions">
      <button class="btn-sm btn-outline" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn-sm btn-accent" onclick="saveRes('link')">${t('save')}</button>
    </div>`);
}
function saveRes(type){
  const s=val('rs'),ti=val('rt');
  if(!s||!ti){toast(t('fillRequired'),'error');return;}
  const item={id:Date.now(),subject:s,type,title:ti};
  if(type==='note')item.content=val('rc');
  else{item.url=val('ru');item.desc=val('rd');}
  const list=UD.res();list.push(item);UD.setRes(list);
  closeModal();toast(t('resourceAdded'),'success');
  if(activeResSub)rdSubjRes(activeResSub);else rdResources();
}
function delRes(id){
  UD.setRes(UD.res().filter(r=>r.id!==id));
  if(activeResSub)rdSubjRes(activeResSub);else rdResources();
}

// ===== ABOUT (WITH FULL TEAM) =====
function rdAbout(){
  const team=[
    { name:'Mahmud Lawan',     role:'Developed by Mahmud Lawan', init:'M', color:'linear-gradient(135deg,#6c63ff,#f5c842)' },
    
  ];
  set('page-content',`
    <div class="about-page">
      <div class="about-hero">
        <div class="about-logo">E</div>
        <div class="about-title">ELITE</div>
        <div class="about-subtitle">${t('smartPlatform')}</div>
        <span class="badge badge-purple">${t('version')}</span>
      </div>

      <div class="card mb-4" style="text-align:center;padding:32px 24px">
        <div style="font-size:13px;color:var(--text-secondary);letter-spacing:2px;margin-bottom:20px;font-family:var(--font-display)">${t('teamTitle').toUpperCase()}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px">
          ${team.map(m=>`
            <div style="background:var(--bg-hover);border-radius:14px;padding:24px 16px;border:1px solid var(--border)">
              <div style="width:60px;height:60px;border-radius:50%;background:${m.color};margin:0 auto 14px;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-size:24px;font-weight:800;color:white;box-shadow:0 8px 24px rgba(0,0,0,0.3)">${m.init}</div>
              <div style="font-family:var(--font-display);font-size:16px;font-weight:700;margin-bottom:6px">${m.name}</div>
              <div style="font-size:12px;color:var(--text-secondary);line-height:1.5">${m.role}</div>
            </div>`).join('')}
        </div>
        <div style="margin-top:20px;font-size:13px;color:var(--text-muted)">Data Science 2025 · Universitas Muhammadiyah Sumatera Utara (UMSU)</div>
      </div>

      <div class="about-features">
        ${[
          ['📋',lang==='id'?'Pelacak Tugas Cerdas':'Smart Assignment Tracker',lang==='id'?'Prediktor risiko & saran':'Risk predictor & suggestions'],
          ['📅',lang==='id'?'Manajer Jadwal':'Schedule Manager',lang==='id'?'Tabel mingguan visual':'Visual weekly timetable'],
          ['👥',lang==='id'?'Ruang Kerja Kelompok':'Group Workspace',lang==='id'?'Bergabung, chat & tugas bersama':'Join, chat & share tasks'],
          ['💬',lang==='id'?'Diskusi Bersama':'Shared Discussions',lang==='id'?'Chat real-time semua pengguna':'Real-time chat all users'],
          ['📊',lang==='id'?'Pelacak IPK':'GPA Tracker',lang==='id'?'Kalkulasi IPK langsung':'Live GPA calculation'],
          ['⏱️',lang==='id'?'Mode Fokus':'Focus Mode',lang==='id'?'Timer Pomodoro & riwayat':'Pomodoro timer & history'],
          ['📁',lang==='id'?'Pusat Sumber Belajar':'Resource Hub',lang==='id'?'Catatan & tautan per mata kuliah':'Notes & links per subject'],
          ['💾',lang==='id'?'Akun Tersimpan':'Persistent Accounts',lang==='id'?'Login & data tersimpan':'Login & data saved always'],
        ].map(([icon,name,desc])=>`
          <div class="about-feature">
            <div class="about-feature-icon">${icon}</div>
            <div class="about-feature-text"><h4>${name}</h4><p>${desc}</p></div>
          </div>`).join('')}
      </div>
      <div style="text-align:center;margin-top:40px;color:var(--text-muted);font-size:13px">
        <p>© 2025 ELITE Team · Student Survival OS v3.0</p>
        <p style="margin-top:4px">Built with ❤️ for students everywhere</p>
      </div>
    </div>`);
}

// ===== MODAL =====
function modal(title, body){
  document.getElementById('modal-title').textContent=title;
  document.getElementById('modal-body').innerHTML=body;
  document.getElementById('modal-overlay').classList.remove('hidden');
}
function closeModal(){ document.getElementById('modal-overlay').classList.add('hidden'); }

// ===== TOAST =====
function toast(msg,type='info'){
  const el=document.getElementById('toast');
  el.textContent=msg; el.className='toast show '+type;
  setTimeout(()=>el.className='toast',3200);
}

// ===== HELPERS =====
function set(id,html){ const el=document.getElementById(id); if(el) el.innerHTML=html; }

// Close notifications when clicking outside
document.addEventListener('click',e=>{
  const p=document.getElementById('notif-panel');
  if(p&&!p.contains(e.target)&&!e.target.closest('.notif-btn')) p.classList.add('hidden');
});

// ===== INIT =====
window.onload = () => {
  seedOnce();
  setLang('en');
  // Auto-login if session saved
  const savedEmail = DB.get('sess_active');
  if (savedEmail) {
    const accs = DB.get('accounts')||[];
    const acc  = accs.find(a=>a.email===savedEmail);
    if (acc) { doLogin(acc); return; }
  }
};
