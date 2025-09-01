
import { Turno, TurnoDetalle } from '../models';

const KEY_TURNOS = 'turnos';
const KEY_DETALLES = 'turnos_detalle';

//Lee la lista de cabeceras de turnos desde la memoria del navegador
function getTurnos(): Turno[] {
  const raw = localStorage.getItem(KEY_TURNOS);
  if (!raw) { localStorage.setItem(KEY_TURNOS, JSON.stringify([])); return []; }
  try { return JSON.parse(raw) as Turno[]; } catch { return []; }
}
function saveTurnos(items: Turno[]) {
  localStorage.setItem(KEY_TURNOS, JSON.stringify(items));
}

function getDetalles(): TurnoDetalle[] {
  const raw = localStorage.getItem(KEY_DETALLES);
  if (!raw) { localStorage.setItem(KEY_DETALLES, JSON.stringify([])); return []; }
  try { return JSON.parse(raw) as TurnoDetalle[]; } catch { return []; }
}
function saveDetalles(items: TurnoDetalle[]) {
  localStorage.setItem(KEY_DETALLES, JSON.stringify(items));
}

function nextId(): number {
  const max = getTurnos().reduce((m, t) => Math.max(m, t.idTurno), 0);
  return max + 1;
}

export const turnosRepo = {
  getAll(): (Turno & { detalles: TurnoDetalle[] })[] {
    const t = getTurnos();
    const d = getDetalles();
    return t
      .map(x => ({ ...x, detalles: d.filter(dd => dd.idTurno === x.idTurno) }))
      .sort((a, b) => {
        if (a.fecha === b.fecha) return a.horaInicioAgendamiento.localeCompare(b.horaInicioAgendamiento);
        return a.fecha.localeCompare(b.fecha);
      });
  },

  // Filtra los turnos por la fecha indicada
  getByFecha(fecha: string): (Turno & { detalles: TurnoDetalle[] })[] {
    return this.getAll().filter(x => x.fecha === fecha);
  },

  add(cab: Omit<Turno, 'idTurno'>, detalles: Omit<TurnoDetalle, 'idTurno'>[]): number {
    const id = nextId();
    const nuevo: Turno = { ...cab, idTurno: id };
    saveTurnos([...getTurnos(), nuevo]);
    const dets = detalles.map(d => ({ ...d, idTurno: id }));
    saveDetalles([...getDetalles(), ...dets]);
    return id;
  },

  update(cab: Turno, detalles: Omit<TurnoDetalle, 'idTurno'>[]): void {
    saveTurnos(getTurnos().map(t => t.idTurno === cab.idTurno ? { ...cab } : t));
    // reemplazo completo de detalles
    const restantes = getDetalles().filter(d => d.idTurno !== cab.idTurno);
    saveDetalles([...restantes, ...detalles.map(d => ({ ...d, idTurno: cab.idTurno }))]);
  },

  // Borra la cabecera y también todos los detalles asociados a ese turno
  remove(idTurno: number): void {
    saveTurnos(getTurnos().filter(t => t.idTurno !== idTurno));
    saveDetalles(getDetalles().filter(d => d.idTurno !== idTurno));
  },

  //Marca el inicio de la recepción, se guarda la hora de inicio y se asigna la jaula elegida
  setInicioRecepcion(idTurno: number, hora: string, idJaula: number) {
    saveTurnos(getTurnos().map(t =>
      t.idTurno === idTurno ? { ...t, horaInicioRecepcion: hora, idJaula } : t
    ));
  },

  //Marca el fin de la recepción, la pantalla de Recepción luego libera la jaula
  setFinRecepcion(idTurno: number, hora: string) {
    saveTurnos(getTurnos().map(t =>
      t.idTurno === idTurno ? { ...t, horaFinRecepcion: hora } : t
    ));
  },

  reset() {
    localStorage.removeItem(KEY_TURNOS);
    localStorage.removeItem(KEY_DETALLES);
  }
};
