
import { Producto } from '../models';

const KEY = 'productos';

//Los datos proveídos son el id y el nombre del producto
function seed(): Producto[] {
  return [
    { idProducto: 1, nombre: 'Harina' },
    { idProducto: 2, nombre: 'Azúcar' },
    { idProducto: 3, nombre: 'Aceite' },
  ];
}

//Se lee y guarda la lista de productos desde la memoria del navegador.
function getDb(): Producto[] {
  const raw = localStorage.getItem(KEY);
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(seed()));
    return seed();
  }
  try { return JSON.parse(raw) as Producto[]; } catch { return []; }
}

function saveDb(items: Producto[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
}

export const productosRepo = {
  getAll(): Producto[] { return getDb().slice().sort((a,b)=>a.nombre.localeCompare(b.nombre)); },
  getNextId(): number { return (getDb().reduce((m, p) => Math.max(m, p.idProducto), 0) || 0) + 1; },
  add(nombre: string): void {
    const items = getDb();
    items.push({ idProducto: this.getNextId(), nombre: nombre.trim() });
    saveDb(items);
  },
  //Cambia el nombre del producto
  update(idProducto: number, nombre: string): void {
    saveDb(getDb().map(p => p.idProducto === idProducto ? { ...p, nombre: nombre.trim() } : p));
  },
  //Se elimina un producto
  remove(idProducto: number): void {
    saveDb(getDb().filter(p => p.idProducto !== idProducto));
  },
  //Se borran los datos guardados y se vuelve a los iniciales.
  reset(): void {
    localStorage.removeItem(KEY);
    this.getAll();
  }
};
