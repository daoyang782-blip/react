import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';

// --- ໜ້າຫຼັກ (Home Page) ---
const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState(null);

  // ເພີ່ມ ຫຼື ອັບເດດວຽກ
  const addOrUpdateTask = () => {
    if (!input.trim()) return; // ຖ້າບໍ່ມີການປ້ອນຂໍ້ມູນແມ່ນບໍ່ໃຫ້ເພີ່ມ

    if (editingId) {
      setTasks(tasks.map(t => t.id === editingId ? { ...t, text: input } : t));
      setEditingId(null);
    } else {
      setTasks([...tasks, { id: Date.now(), text: input, completed: false }]);
    }
    setInput('');
  };

  // ລຶບວຽກ
  const deleteTask = (id) => {
    if (window.confirm('ທ່ານແນ່ໃຈບໍ່ວ່າຈະລຶບລາຍການນີ້?')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  // ໝາຍວ່າສຳເລັດແລ້ວ
  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // ເມື່ອກົດປຸ່ມແກ້ໄຂ
  const startEdit = (task) => {
    setInput(task.text);
    setEditingId(task.id);
  };

  return (
    <div className="content-card">
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>📝 ລາຍການວຽກຂອງຂ້ອຍ</h2>
      
      <div className="input-group">
        <input 
          type="text" 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="ວາງແຜນວຽກຂອງທ່ານ..." 
        />
        <button className={`btn-add ${editingId ? 'edit-mode' : ''}`} onClick={addOrUpdateTask}>
          {editingId ? 'ອັບເດດ' : 'ເພີ່ມວຽກ'}
        </button>
      </div>

      <ul className="task-list">
        {tasks.length === 0 && <p style={{ textAlign: 'center', color: '#888' }}>ຍັງບໍ່ມີລາຍການວຽກເທື່ອ</p>}
        {tasks.map(task => (
          <li key={task.id} className={task.completed ? 'task-item completed' : 'task-item'}>
            <span onClick={() => toggleComplete(task.id)} className="task-text">
              {task.text}
            </span>
            <div className="task-actions">
              <button className="btn-edit" onClick={() => startEdit(task)}>ແກ້ໄຂ</button>
              <button className="btn-delete" onClick={() => deleteTask(task.id)}>ລຶບ</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

// --- ໜ້າໂປຣໄຟລ໌ (Profile Page) ---
const Profile = () => (
  <div className="content-card profile-card">
    <div className="profile-header">
      <div className="avatar">👤</div>
      <h2>ຂໍ້ມູນສ່ວນຕົວ</h2>
    </div>
    <div className="profile-info">
      <p><strong>ຊື່ຜູ້ໃຊ້:</strong> ຊິງຊິງ ນັກພັດທະນາ</p>
      <p><strong>ສະຖານະ:</strong> ກຳລັງຮຽນຮູ້ React</p>
      <p><strong>ເວີຊັນແອັບ:</strong> 1.0.0</p>
    </div>
  </div>
);

// --- ອົງປະກອບຫຼັກ (Main App) ---
export default function App() {
  return (
    <Router>
      <div className="main-wrapper">
        {/* ແຖບເມນູປຸ່ມງາມໆ */}
        <nav className="navbar">
          <NavLink 
            to="/" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            🏠 ໜ້າຫຼັກ
          </NavLink>
          <NavLink 
            to="/profile" 
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            👤 ໂປຣໄຟລ໌
          </NavLink>
        </nav>

        {/* ສ່ວນສະແດງເນື້ອຫາຕາມ Route */}
        <div className="route-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}