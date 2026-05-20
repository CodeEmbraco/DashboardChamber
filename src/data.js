// Usuarios y roles
export const USERS = [
  { id: "samson", name: "Samson Edo", role: "master" },
  { id: "marcos", name: "Marcos Wippel", role: "master" },
  { id: "fabian", name: "Fabian Lozano", role: "master" },

  { id: "michel", name: "Michel Moreira", role: "standard" },
  { id: "guilherme", name: "guilherme Muhlmann", role: "standard" },
  { id: "jasonb", name: "Jason Bradford", role: "standard" },
  { id: "pedro", name: "Pedro Soprana", role: "standard" },
  { id: "joao", name: "Joao Bonsenhor", role: "standard" },
  { id: "drew", name: "Drew Martin", role: "standard" },
  { id: "jhon", name: "Jhon Prall", role: "standard" },
  { id: "zicover", name: "Zicover Jaura", role: "standard" },
  { id: "johari", name: "Johari Gregorio", role: "standard" },
  { id: "jasons", name: "Jason Snooks", role: "standard" },
  { id: "daniel", name: "Daniel Gonzales", role: "standard" },
  { id: "max", name: "Max Rosenbaum", role: "standard" },
  { id: "christine", name: "Christine Efthim", role: "standard" },
  { id: "patricia", name: "Patricia Laktisova", role: "standard" },
];

// Recursos (cámaras)
export const RESOURCES = [
  "CH-1A",
  "CH-1B",
  "CH-2A",
  "CH-2B",
  "CH-3"
];

// Estados (ocupada, disponible, vacaciones, no disponible)
export const STATUS = [
  "occupied",
  "available",
  "vacation",
  "not-available"
];

// Ejemplo inicial de reservas (puedes vaciarlo)
export const INITIAL_RESERVATIONS = [
  {
    id: "r1",
    resource: "CH-1A",
    userId: "samson",
    title: "Ensayo",
    reason: "Prueba de cámara",
    start: new Date().toISOString().slice(0,16), // ISO local
    end: new Date(new Date().getTime() + 60*60*1000).toISOString().slice(0,16),
    status: "occupied"
  }
];
