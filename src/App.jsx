import React, { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard";
import { INITIAL_RESERVATIONS, USERS } from "./data";
import './App.css';

export default function App(){
  const [reservations, setReservations] = useState(() => {
    const raw = localStorage.getItem("ch_reservations");
    if(raw) return JSON.parse(raw);
    localStorage.setItem("ch_reservations", JSON.stringify(INITIAL_RESERVATIONS));
    return INITIAL_RESERVATIONS;
  });

  useEffect(()=> {
    localStorage.setItem("ch_reservations", JSON.stringify(reservations));
  }, [reservations]);

  // Simula usuario actual (change según login real)
  const [currentUser, setCurrentUser] = useState(USERS[0]);

  return (
    <div className="app">
      <Dashboard
        reservations={reservations}
        setReservations={setReservations}
        currentUser={currentUser}
        setCurrentUser={setCurrentUser}
      />
    </div>
  );
}
