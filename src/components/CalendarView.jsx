import React from "react";
import { getWeekNumber } from "../utils";
import { RESOURCES } from "../data";

function formatDateInputToLocal(dt) {
  const d = new Date(dt);
  return d.toLocaleString();
}

export default function CalendarView({
  view, date, setDate, reservations, currentUser, selectedResource, onEdit
}) {
  const today = new Date(date);

  // Simple render strategies for each view.
  if(view === "year") {
    // show 52 weeks summary
    const weeks = [];
    const year = today.getFullYear();
    for(let w=1; w<=52; w++){
      weeks.push(w);
    }
    return (
      <div className="calendar year-view">
        <h3>Año {year} — Semanas 1-52</h3>
        <div className="weeks-grid">
          {weeks.map(w => {
            const weekRes = reservations.filter(r => {
              const wk = getWeekNumber(new Date(r.start));
              return wk === w && (selectedResource === "all" || r.resource === selectedResource);
            });
            return (
              <div key={w} className="week-card">
                <div className="week-header">Semana {w}</div>
                <div className="week-body">
                  {weekRes.length ? weekRes.map(rr => (
                    <div key={rr.id} className={`entry state-${rr.status}`} onClick={() => onEdit(rr)}>
                      <div><b>{rr.resource}</b></div>
                      <div>{rr.title} — {rr.userId}</div>
                    </div>
                  )) : <div className="empty">Libre</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if(view === "month") {
    const monthName = today.toLocaleString(undefined, { month: "long", year: "numeric" });
    return (
      <div className="calendar month-view">
        <h3>{monthName}</h3>
        <div className="month-grid">
          {RESOURCES.map(res => (
            <div key={res} className="resource-row">
              <div className="resource-title">{res}</div>
              <div className="resource-cells">
                {Array.from({length:30}).map((_,i) => {
                  const cellDate = new Date(today.getFullYear(), today.getMonth(), i+1);
                  const cellRes = reservations.filter(r =>
                    r.resource === res &&
                    new Date(r.start).toDateString() === cellDate.toDateString()
                  );
                  return (
                    <div key={i} className="cell" title={cellRes.map(c=>c.title).join(", ") || "Libre"}>
                      {cellRes.length ? <div className={`entry state-${cellRes[0].status}`} onClick={() => onEdit(cellRes[0])}>
                        {cellRes[0].title}
                      </div> : <div className="empty">Libre</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if(view === "day") {
    const dayStr = today.toDateString();
    const dayRes = reservations.filter(r =>
      new Date(r.start).toDateString() === dayStr &&
      (selectedResource === "all" || r.resource === selectedResource)
    );
    return (
      <div className="calendar day-view">
        <h3>Día — {dayStr}</h3>
        <div className="day-list">
          {RESOURCES.filter(r => selectedResource==="all" || r===selectedResource).map(res => {
            const rlist = dayRes.filter(rr => rr.resource === res);
            return (
              <div key={res} className="day-row">
                <div className="resource-title">{res}</div>
                <div className="entries">
                  {rlist.length ? rlist.map(rr => (
                    <div key={rr.id} className={`entry state-${rr.status}`} onClick={() => onEdit(rr)}>
                      <div className="title">{rr.title}</div>
                      <div className="meta">{formatDateInputToLocal(rr.start)} - {formatDateInputToLocal(rr.end)} | {rr.userId}</div>
                    </div>
                  )) : <div className="empty">Libre</div>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // default: week view
  const weekNumber = getWeekNumber(today);
  const startOfWeek = new Date(today);
  const day = startOfWeek.getDay();
  const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
  startOfWeek.setDate(diff);
  const days = Array.from({length:7}).map((_,i) => {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    return d;
  });

  return (
    <div className="calendar week-view">
      <h3>Semana {weekNumber} — {days[0].toLocaleDateString()} - {days[6].toLocaleDateString()}</h3>
      <div className="week-table">
        <div className="row header">
          <div className="col resource-col">Recurso / Día</div>
          {days.map((d,i) => <div key={i} className="col day-col">{d.toLocaleDateString(undefined, {weekday:"short", day:"numeric"})}</div>)}
        </div>

        {RESOURCES.filter(r => selectedResource==="all" || r===selectedResource).map(res => (
          <div key={res} className="row">
            <div className="col resource-col">{res}</div>
            {days.map((d,i) => {
              const cellRes = reservations.filter(rr =>
                rr.resource === res &&
                new Date(rr.start).toDateString() === d.toDateString()
              );
              return (
                <div key={i} className="col day-col">
                  {cellRes.length ? cellRes.map(c => (
                    <div key={c.id} className={`entry state-${c.status}`} onClick={() => onEdit(c)}>
                      <div className="title">{c.title}</div>
                      <div className="meta">{new Date(c.start).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})} - {new Date(c.end).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"})}</div>
                    </div>
                  )) : <div className="empty">Libre</div>}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
