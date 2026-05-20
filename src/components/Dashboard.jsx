import React, { useMemo, useState } from "react";
import Header from "./Header";
import CalendarView from "./CalendarView";
import ReservationForm from "./ReservationForm";
import Legend from "./Legend";
import { USERS, RESOURCES } from "../data";

export default function Dashboard({ reservations, setReservations, currentUser, setCurrentUser }) {
  const [view, setView] = useState("week"); // day, week, month, year
  const [selectedResource, setSelectedResource] = useState("all");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const canEdit = currentUser.role === "master";

  function handleAdd(res) {
    setEditItem(null);
    setShowForm(true);
  }

  function handleSave(newRes) {
    if(newRes.id) {
      setReservations(prev => prev.map(r => r.id === newRes.id ? newRes : r));
    } else {
      newRes.id = "r_" + Math.random().toString(36).slice(2,9);
      setReservations(prev => [...prev, newRes]);
    }
    setShowForm(false);
  }

  function handleDelete(id) {
    setReservations(prev => prev.filter(r => r.id !== id));
    setShowForm(false);
  }

  return (
    <div className="dashboard">
      <Header currentUser={currentUser} setCurrentUser={setCurrentUser} users={USERS} />
      <div className="controls">
        <div className="left-controls">
          <label>Recurso:</label>
          <select value={selectedResource} onChange={e => setSelectedResource(e.target.value)}>
            <option value="all">Todos</option>
            {RESOURCES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>

          <label>Vista:</label>
          <select value={view} onChange={e => setView(e.target.value)}>
            <option value="day">Día</option>
            <option value="week">Semana</option>
            <option value="month">Mes</option>
            <option value="year">Año (1-52)</option>
          </select>

          <button onClick={() => setSelectedDate(new Date())}>Hoy</button>
        </div>

        <div className="right-controls">
          {canEdit && <button onClick={() => handleAdd()}>Añadir reserva</button>}
        </div>
      </div>

      <Legend />

      <CalendarView
        view={view}
        date={selectedDate}
        setDate={setSelectedDate}
        reservations={reservations}
        setReservations={setReservations}
        currentUser={currentUser}
        selectedResource={selectedResource}
        onEdit={(r)=> { setEditItem(r); setShowForm(true); }}
      />

      {showForm && (
        <ReservationForm
          initial={editItem}
          onClose={() => setShowForm(false)}
          onSave={handleSave}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
