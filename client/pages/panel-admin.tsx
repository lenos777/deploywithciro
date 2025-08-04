import React, { useState, useRef, useEffect } from "react";
import './panel-admin.css';
import './panel-admin-students.css';

const skillList = [
  "Maqsad qo'yish", "Vaqtni boshqarish", "Muloqat", "Mojaroni hal qilish", "Hissiy intelekt", "Tanqidiy fikrlash", "Qadriyat", "O'zini hurmat qilish", "Mentalitet", "Meditatsiya", "Sog'lom do'stlashish", "Diqqat", "Yaxshi odatlar", "Raqamli dunyoda", "Nutq madaniyati (notiqlik)", "Moliyaviy savodxonlik", "Tozalik va estetika", "Qat'iyat va chidamlilik", "Risk menejmenti", "Liderlik"
];

export default function PanelAdmin() {
  // Sahifa holati
  const [activePage, setActivePage] = useState('dashboard');
  // Sidebar interaktivligi
  const [sidebarActive, setSidebarActive] = useState(false);
  const sidebarRef = useRef(null);
  const overlayRef = useRef(null);

  // Shogirdlar ro'yxati va modal state
  // Demo yoki local data yo'q, faqat API orqali ishlaydi
  const [disciples, setDisciples] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newFullName, setNewFullName] = useState("");
  const [newAbout, setNewAbout] = useState("");
  const [newImg, setNewImg] = useState("");
  const [newSkills, setNewSkills] = useState(Array(20).fill(""));
  const [newAchievements, setNewAchievements] = useState([]);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [achYear, setAchYear] = useState("");
  const [achText, setAchText] = useState("");
  const [editIdx, setEditIdx] = useState(null);
  const [editFullName, setEditFullName] = useState("");
  const [editAbout, setEditAbout] = useState("");
  const [editImg, setEditImg] = useState("");
  const [editSkills, setEditSkills] = useState(Array(20).fill(""));
  const [editAchievements, setEditAchievements] = useState([]);
  const [showEditAchievementModal, setShowEditAchievementModal] = useState(false);
  const [editAchYear, setEditAchYear] = useState("");
  const [editAchText, setEditAchText] = useState("");

  // Shogirdlar ro'yxatini olish
  useEffect(() => {
    fetch('/api/disciples')
      .then(res => res.json())
      .then(data => setDisciples(data.disciples || []));
  }, []);

  // Qo'shish
  const handleAddDisciple = async (e) => {
    e.preventDefault();
    const newDisciple = {
      fullName: newFullName,
      about: newAbout,
      img: newImg,
      skills: newSkills.map(s => Number(s) || 0),
      yutuq: newAchievements,
    };
    await fetch('/api/disciples', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newDisciple),
    });
    setShowAddModal(false);
    setNewFullName("");
    setNewAbout("");
    setNewImg("");
    setNewSkills(Array(20).fill(""));
    setNewAchievements([]);
    fetch('/api/disciples')
      .then(res => res.json())
      .then(data => setDisciples(data.disciples || []));
  };
  // O'chirish
  const handleDeleteDisciple = async (idx) => {
    const disciple = disciples[idx];
    if (!disciple || !disciple._id) return;
    await fetch(`/api/disciples/${disciple._id}`, { method: 'DELETE' });
    fetch('/api/disciples')
      .then(res => res.json())
      .then(data => setDisciples(data.disciples || []));
  };
  // Tahrirlash
  const openEditModal = (idx) => {
    setEditIdx(idx);
    setEditFullName(disciples[idx].fullName);
    setEditAbout(disciples[idx].about);
    setEditImg(disciples[idx].img || "");
    setEditSkills(disciples[idx].skills ? disciples[idx].skills.map(String) : Array(20).fill(""));
    setEditAchievements(disciples[idx].yutuq || []);
  };
  const handleEditDisciple = async (e) => {
    e.preventDefault();
    if (editIdx === null) return;
    const disciple = disciples[editIdx];
    const updatedDisciple = {
      fullName: editFullName,
      about: editAbout,
      img: editImg,
      skills: editSkills.map(s => Number(s) || 0),
      yutuq: editAchievements,
    };
    await fetch(`/api/disciples/${disciple._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedDisciple),
    });
    setEditIdx(null);
    setEditFullName("");
    setEditAbout("");
    setEditImg("");
    setEditSkills(Array(20).fill(""));
    setEditAchievements([]);
    fetch('/api/disciples')
      .then(res => res.json())
      .then(data => setDisciples(data.disciples || []));
  };

  // Hamburger va overlay interaktivligi
  const openSidebar = () => setSidebarActive(true);
  const closeSidebar = () => setSidebarActive(false);
  useEffect(() => {
    if (sidebarActive) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [sidebarActive]);

  return (
    <div className="admin-container">
      {/* Sidebar Overlay (mobil) */}
      <div
        ref={overlayRef}
        className={`sidebar-overlay${sidebarActive ? ' active' : ''}`}
        onClick={closeSidebar}
      ></div>
      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`sidebar${sidebarActive ? ' active' : ''}`}
      >
        {/* Mobilda sidebar yopish tugmasi */}
        <button
          className="sidebar-close-btn"
          style={{display: 'block', position: 'absolute', top: 16, right: 16, background: 'transparent', border: 'none', fontSize: 28, color: '#fff', cursor: 'pointer', zIndex: 2001}}
          onClick={closeSidebar}
          aria-label="Yopish"
        >
          ×
        </button>
        <h1>Admin Panel</h1>
        <ul className="sidebar-menu">
          <li>
            <a href="#" className={activePage==='dashboard' ? 'active' : ''} onClick={()=>{setActivePage('dashboard'); closeSidebar();}}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M3 13H11V3H3V13ZM3 21H11V15H3V21ZM13 21H21V11H13V21ZM13 3V9H21V3H13Z" fill="currentColor"/></svg>
              Dashboard
            </a>
          </li>
          <li>
            <a href="#" className={activePage==='disciples' ? 'active' : ''} onClick={()=>{setActivePage('disciples'); closeSidebar();}}>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path d="M16 7C16 9.20914 14.2091 11 12 11C9.79086 11 8 9.20914 8 7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7Z" stroke="currentColor" strokeWidth="2"/><path d="M12 14C8.13401 14 5 17.134 5 21H19C19 17.134 15.866 14 12 14Z" stroke="currentColor" strokeWidth="2"/></svg>
              Shogirdlar
            </a>
          </li>
        </ul>
        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24"><path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/></svg>
            </div>
            <div className="user-info">
              <div className="username">Admin</div>
              <div className="user-role">Administrator</div>
            </div>
          </div>
        </div>
      </aside>
      {/* Hamburger (mobil) */}
      <button
        className={`hamburger-btn${sidebarActive ? ' active' : ''}`}
        onClick={openSidebar}
        aria-label="Menyuni ochish"
      >
        <span className="hamburger-icon">
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </span>
      </button>
      {/* Main content */}
      <div className="main-content">
        {/* Navbar */}
        <div className="navbar">
          <div className="navbar-left">
            <nav className="breadcrumb">
              <span>Admin Panel</span>
              <span className="breadcrumb-separator">/</span>
              <span className="font-semibold text-[#40bf83]">{activePage==='dashboard' ? 'Dashboard' : 'Shogirdlar'}</span>
            </nav>
          </div>
          <div className="navbar-right">
            <div className="search-box">
              <input type="text" placeholder="Qidirish..." />
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/><path d="M21 21L17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
            <div className="notification-icon">
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path d="M15 17H20L18.5 15.5M18.5 15.5C19.3284 14.6716 20 13.4183 20 12C20 8.68629 17.3137 6 14 6C10.6863 6 8 8.68629 8 12C8 13.4183 8.67157 14.6716 9.5 15.5M18.5 15.5L9.5 15.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <span className="notification-badge">3</span>
            </div>
          </div>
        </div>
        {/* Content area */}
        <div className="content-area">
          {activePage === 'dashboard' && (
            <>
              <div className="dashboard-header"><h2>Dashboard</h2></div>
              <div className="dashboard-grid">
                {/* Stats-card */}
                <div className="card stats-card">
                  <div className="icon">
                    <svg width="48" height="48" fill="none" viewBox="0 0 24 24"><path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89317 18.7122 8.75608 18.1676 9.45768C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <div className="number">{disciples.length}</div>
                  <div className="label">Jami shogirdlar</div>
                </div>
                {/* Recent-card */}
                <div className="card recent-card">
                  <div className="icon">
                    <svg width="48" height="48" fill="none" viewBox="0 0 24 24"><path d="M20 21V19C20 17.9391 19.5786 16.9217 18.8284 16.1716C18.0783 15.4214 17.0609 15 16 15H8C6.93913 15 5.92172 15.4214 5.17157 16.1716C4.42143 16.9217 4 17.9391 4 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 11C14.2091 11 16 9.20914 16 7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7C8 9.20914 9.79086 11 12 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <div className="title">So'nggi qo'shilgan shogird:</div>
                  {disciples.length > 0 ? (
                    <>
                      <div className="student-name">{disciples[disciples.length-1].fullName}</div>
                      <div className="student-info">{disciples[disciples.length-1].about}</div>
                    </>
                  ) : (
                    <div className="student-info">Shogirdlar mavjud emas</div>
                  )}
                </div>
              </div>
              {/* Chartlar */}
              <div className="charts-grid">
                {/* Pie Chart: Yutuqlari bor/yo'q shogirdlar */}
                <div className="chart-card">
                  <h3>Yutuqlari bor/yo'q shogirdlar</h3>
                  <div className="chart-container">
                    {/* Bu yerda Chart.js yoki boshqa chart kutubxonasi ishlatiladi */}
                    <div className="w-40 h-40 rounded-full bg-[#40bf83]/20 flex items-center justify-center text-2xl text-white">{disciples.filter(d => d.yutuq && d.yutuq.length > 0).length} / {disciples.filter(d => !d.yutuq || d.yutuq.length === 0).length}</div>
                  </div>
                </div>
                {/* Pie/Donut Chart: Yutuqli shogirdlar foizi */}
                <div className="chart-card">
                  <h3>Yutuqli shogirdlar foizi</h3>
                  <div className="chart-container">
                    {/* Bu yerda Chart.js yoki boshqa chart kutubxonasi ishlatiladi */}
                    <div className="w-40 h-40 rounded-full bg-[#40bf83]/20 flex items-center justify-center text-2xl text-white">{disciples.length ? Math.round((disciples.filter(d => d.yutuq && d.yutuq.length > 0).length / disciples.length) * 100) : 0}%</div>
                  </div>
                </div>
              </div>
            </>
          )}
          {activePage === 'disciples' && (
            <>
              <div className="page-header">
                <h2 className="page-title">Shogirdlar</h2>
                <button className="add-student-btn" onClick={()=>setShowAddModal(true)}>Shogird qo'shish</button>
              </div>
              <div className="students-grid">
                {disciples.map((d, idx) => (
                  <div className="student-card" key={idx}>
                    <div className="student-avatar">
                      {d.img ? (
                        <img src={d.img} alt={d.fullName} />
                      ) : (
                        <div className="student-avatar-placeholder">{d.fullName.charAt(0).toUpperCase()}</div>
                      )}
                    </div>
                    <div className="student-name">{d.fullName}</div>
                    <div className="student-info">{d.about}</div>
                    <div className="student-actions">
                      <button className="action-btn edit-btn" onClick={()=>openEditModal(idx)}>Tahrirlash</button>
                      <button className="action-btn delete-btn" onClick={()=>handleDeleteDisciple(idx)}>O'chirish</button>
                    </div>
                  </div>
                ))}
              </div>
              {/* Qo'shish modal */}
              {showAddModal && (
                <div className="modal active">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h3 className="modal-title">Shogird qo'shish</h3>
                      <button type="button" className="close-btn" onClick={()=>setShowAddModal(false)}>&times;</button>
                    </div>
                    <form className="modal-form" onSubmit={handleAddDisciple}>
                      <div className="form-group">
                        <label className="form-label">To'liq ism familya</label>
                        <input type="text" className="form-input" value={newFullName} onChange={e=>setNewFullName(e.target.value)} required placeholder="Ism familyani kiriting" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Haqida</label>
                        <textarea className="form-textarea" value={newAbout} onChange={e=>setNewAbout(e.target.value)} placeholder="Shogird haqida ma'lumot"></textarea>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Rasm</label>
                        <div className="file-upload-container">
                          <input type="file" className="file-input" id="studentImage" accept="image/*" onChange={e=>{
                            const file = e.target.files[0];
                            if (file) {
                              const url = URL.createObjectURL(file);
                              setNewImg(url);
                            } else {
                              setNewImg("");
                            }
                          }} />
                          <label htmlFor="studentImage" className="file-upload-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="file-upload-text">Rasm tanlash</span>
                          </label>
                          <div className="file-upload-info">
                            <span className="file-name">{newImg ? "Fayl tanlandi" : "Fayl tanlanmagan"}</span>
                          </div>
                          {newImg && <img src={newImg} alt="preview" style={{width:60,height:60,borderRadius:8,marginTop:8}} />}
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Ko'nikmalar</label>
                        <div className="skills-grid">
                          {skillList.map((skill, i) => (
                            <div className="skill-item" key={i}>
                              <label className="skill-label" htmlFor={`skill${i}`}>{skill}</label>
                              <input type="number" className="skill-input" id={`skill${i}`} min="0" max="100" placeholder="0-100" value={newSkills[i] || ""} onChange={e=>{
                                const arr = [...newSkills];
                                arr[i] = e.target.value;
                                setNewSkills(arr);
                              }} />
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Yutuqlar */}
                      <div className="achievements-section">
                        <div className="achievements-header">
                          <label className="form-label">Yutuqlar</label>
                          <button type="button" className="add-achievement-btn" onClick={()=>setShowAchievementModal(true)}>Yutuq qo'shish</button>
                        </div>
                        <div id="achievementsList">
                          {newAchievements.map((ach, i) => (
                            <div className="achievement-item" key={i}>
                              <div className="achievement-info">
                                <div className="achievement-year">{ach.sana}</div>
                                <div className="achievement-text">{ach.yutuq}</div>
                              </div>
                              <button type="button" className="remove-achievement-btn" onClick={()=>{
                                setNewAchievements(newAchievements.filter((_,idx)=>idx!==i));
                              }}>O'chirish</button>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="cancel-btn" onClick={()=>setShowAddModal(false)}>Bekor qilish</button>
                        <button type="submit" className="submit-btn">Saqlash</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
              {/* Yutuq qo'shish modal */}
              {showAchievementModal && (
                <div className="modal active">
                  <div className="modal-content achievement-modal-content">
                    <div className="modal-header">
                      <h3 className="modal-title">Yutuq qo'shish</h3>
                      <button type="button" className="close-btn" onClick={()=>setShowAchievementModal(false)}>&times;</button>
                    </div>
                    <form className="modal-form" onSubmit={e=>{
                      e.preventDefault();
                      setNewAchievements([...newAchievements, {sana:achYear, yutuq:achText}]);
                      setAchYear(""); setAchText(""); setShowAchievementModal(false);
                    }}>
                      <div className="form-group">
                        <label className="form-label">Yil</label>
                        <input type="number" className="form-input" value={achYear} onChange={e=>setAchYear(e.target.value)} required placeholder="2024" min="1900" max="2050" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Yutuq mazmuni</label>
                        <textarea className="form-textarea" value={achText} onChange={e=>setAchText(e.target.value)} required placeholder="Yutuq haqida batafsil ma'lumot..."></textarea>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="cancel-btn" onClick={()=>setShowAchievementModal(false)}>Bekor qilish</button>
                        <button type="submit" className="submit-btn">Qo'shish</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
              {/* Tahrirlash modal */}
              {editIdx !== null && (
                <div className="modal active">
                  <div className="modal-content">
                    <div className="modal-header">
                      <h3 className="modal-title">Shogirdni tahrirlash</h3>
                      <button type="button" className="close-btn" onClick={()=>setEditIdx(null)}>&times;</button>
                    </div>
                    <form className="modal-form" onSubmit={handleEditDisciple}>
                      <div className="form-group">
                        <label className="form-label">To'liq ism familya</label>
                        <input type="text" className="form-input" value={editFullName} onChange={e=>setEditFullName(e.target.value)} required placeholder="Ism familyani kiriting" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Haqida</label>
                        <textarea className="form-textarea" value={editAbout} onChange={e=>setEditAbout(e.target.value)} placeholder="Shogird haqida ma'lumot"></textarea>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Rasm</label>
                        <div className="file-upload-container">
                          <input type="file" className="file-input" id="editStudentImage" accept="image/*" onChange={e=>{
                            const file = e.target.files[0];
                            if (file) {
                              const url = URL.createObjectURL(file);
                              setEditImg(url);
                            } else {
                              setEditImg("");
                            }
                          }} />
                          <label htmlFor="editStudentImage" className="file-upload-btn">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M7 10L12 15L17 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                            <span className="file-upload-text">Rasm tanlash</span>
                          </label>
                          <div className="file-upload-info">
                            <span className="file-name">{editImg ? "Fayl tanlandi" : "Fayl tanlanmagan"}</span>
                          </div>
                          {editImg && <img src={editImg} alt="preview" style={{width:60,height:60,borderRadius:8,marginTop:8}} />}
                        </div>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Ko'nikmalar</label>
                        <div className="skills-grid">
                          {skillList.map((skill, i) => (
                            <div className="skill-item" key={i}>
                              <label className="skill-label" htmlFor={`editSkill${i}`}>{skill}</label>
                              <input type="number" className="skill-input" id={`editSkill${i}`} min="0" max="100" placeholder="0-100" value={editSkills[i] || ""} onChange={e=>{
                                const arr = [...editSkills];
                                arr[i] = e.target.value;
                                setEditSkills(arr);
                              }} />
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Yutuqlar */}
                      <div className="achievements-section">
                        <div className="achievements-header">
                          <label className="form-label">Yutuqlar</label>
                          <button type="button" className="add-achievement-btn" onClick={()=>setShowEditAchievementModal(true)}>Yutuq qo'shish</button>
                        </div>
                        <div id="achievementsList">
                          {editAchievements.map((ach, i) => (
                            <div className="achievement-item" key={i}>
                              <div className="achievement-info">
                                <div className="achievement-year">{ach.sana}</div>
                                <div className="achievement-text">{ach.yutuq}</div>
                              </div>
                              <button type="button" className="remove-achievement-btn" onClick={()=>{
                                setEditAchievements(editAchievements.filter((_,idx)=>idx!==i));
                              }}>O'chirish</button>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="cancel-btn" onClick={()=>setEditIdx(null)}>Bekor qilish</button>
                        <button type="submit" className="submit-btn">Saqlash</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
              {/* Yutuq tahrirlash modal */}
              {showEditAchievementModal && (
                <div className="modal active">
                  <div className="modal-content achievement-modal-content">
                    <div className="modal-header">
                      <h3 className="modal-title">Yutuq qo'shish</h3>
                      <button type="button" className="close-btn" onClick={()=>setShowEditAchievementModal(false)}>&times;</button>
                    </div>
                    <form className="modal-form" onSubmit={e=>{
                      e.preventDefault();
                      setEditAchievements([...editAchievements, {sana:editAchYear, yutuq:editAchText}]);
                      setEditAchYear(""); setEditAchText(""); setShowEditAchievementModal(false);
                    }}>
                      <div className="form-group">
                        <label className="form-label">Yil</label>
                        <input type="number" className="form-input" value={editAchYear} onChange={e=>setEditAchYear(e.target.value)} required placeholder="2024" min="1900" max="2050" />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Yutuq mazmuni</label>
                        <textarea className="form-textarea" value={editAchText} onChange={e=>setEditAchText(e.target.value)} required placeholder="Yutuq haqida batafsil ma'lumot..."></textarea>
                      </div>
                      <div className="modal-footer">
                        <button type="button" className="cancel-btn" onClick={()=>setShowEditAchievementModal(false)}>Bekor qilish</button>
                        <button type="submit" className="submit-btn">Qo'shish</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
} 