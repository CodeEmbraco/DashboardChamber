import React from "react";
import logo from "../assets/logo-nidec.png";

export default function Header({ currentUser, setCurrentUser, users }) {
  return (
    <header className="header">
      <div className="brand">
        <img src={logo} alt="logo" className="logo" />
        <div className="title">
          <h1>Chamber interactive dashboard</h1>
        </div>
      </div>

      <div className="user-select">
        <label>Usuario:</label>
        <select value={currentUser.id} onChange={e => {
          const u = users.find(x => x.id === e.target.value);
          setCurrentUser(u);
        }}>
          {users.map(u => <option key={u.id} value={u.id}>{u.name} ({u.role})</option>)}
        </select>
      </div>
    </header>
  );
}
