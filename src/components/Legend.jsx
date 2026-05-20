import React from "react";
export default function Legend(){
  return (
    <div className="legend">
      <span className="legend-item"><b>Estados:</b></span>
      <span className="legend-item state-available">Disponible</span>
      <span className="legend-item state-occupied">Ocupada</span>
      <span className="legend-item state-vacation">Vacaciones</span>
      <span className="legend-item state-not-available">No disponible</span>
    </div>
  );
}
