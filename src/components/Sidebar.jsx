
function Sidebar() {
  return (
    <aside className="sidebar">
      <h1>UniTrack 🌿</h1>
      <p className="sidebar-subtitle">Student Portal</p>

      <nav>
        <a href="#dashboard" className="active">🏠 Dashboard</a>
        <a href="#students">👩‍🎓 Students</a>
        <a href="#analytics">📊 Analytics</a>
        <a href="#records">📁 Records</a>
      </nav>

      <div className="sidebar-bottom">
        <p>Learn • Grow • Achieve</p>
      </div>
    </aside>
  );
}

export default Sidebar;
