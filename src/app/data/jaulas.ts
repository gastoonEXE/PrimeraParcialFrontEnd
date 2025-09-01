
import { Jaula } from '../models';

const KEY = 'jaulas';

//Los datos proveídos son el id, nombre de la jaula y estado de uso, donde S = ocupada y N = libre
function seed(): Jaula[] {
  return [
    { idJaula: 1, nombre: 'Jaula 1', enUso: 'N' },
    { idJaula: 2, nombre: 'Jaula 2', enUso: 'N' },
    { idJaula: 3, nombre: 'Jaula 3', enUso: 'N' },
  ];
}

// Se lee y se guarda la lista de jaulas desde la memoria del navegador, con localStorage y saveDb.

function getDb(): Jaula[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(seed()));
    return seed();
  }
  try { return JSON.parse(raw) as Jaula[]; } catch { return []; }
}

function saveDb(items: Jaula[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export const jaulasRepo = {
  getAll(): Jaula[] { return getDb().slice().sort((a,b)=>a.nombre.localeCompare(b.nombre)); },
  getNextId(): number { return (getDb().reduce((m, j) => Math.max(m, j.idJaula), 0) || 0) + 1; },
  add(nombre: string): void {
    const items = getDb();
    items.push({ idJaula: this.getNextId(), nombre: nombre.trim(), enUso: 'N' });
    saveDb(items);
  },
  //Cambia el nombre de la jaula
  update(idJaula: number, nombre: string): void {
    saveDb(getDb().map(j => j.idJaula === idJaula ? { ...j, nombre: nombre.trim() } : j));
  },
  //Marca la jaula como ocupada o libre durante la recepción
  toggleUso(idJaula: number, enUso: 'S' | 'N'): void {
    saveDb(getDb().map(j => j.idJaula === idJaula ? { ...j, enUso } : j));
  },
  remove(idJaula: number): void {
    saveDb(getDb().filter(j => j.idJaula !== idJaula));
  },
  reset(): void {
    localStorage.removeItem(KEY);
    this.getAll();
  }
};
