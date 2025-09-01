
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Proveedor } from '../models';

// Servicio de proveedores que mantiene la lista en memoria
@Injectable({ providedIn: 'root' })
export class ProveedoresService {
  private key = 'proveedores';
  private subject = new BehaviorSubject<Proveedor[]>(this.load());
  value$ = this.subject.asObservable();

  //Valores predeterminados los cuales son el id y el nombre del proveedor.
  constructor() {
    if (this.subject.value.length === 0) {
      this.set([
        { idProveedor: 1, nombre: 'Indega S.A.' },
        { idProveedor: 2, nombre: 'Frigorífico Concepción' },
        { idProveedor: 3, nombre: 'Lácteos Lactolanda' },
      ]);
    }
  }

  private load(): Proveedor[] {
    try { return JSON.parse(localStorage.getItem(this.key) || '[]'); }
    catch { return []; }
  }
  private set(rows: Proveedor[]) {
    localStorage.setItem(this.key, JSON.stringify(rows));
    this.subject.next(rows);
  }
  getAll(): Proveedor[] { return this.subject.value; }
  private nextId(): number {
    const ids = this.getAll().map(x => x.idProveedor);
    return (ids.length ? Math.max(...ids) : 0) + 1;
  }

  // Agrega un proveedor nuevo
  create(nombre: string) {
    const item: Proveedor = { idProveedor: this.nextId(), nombre: nombre.trim() };
    this.set([...this.getAll(), item]);
  }

  // Cambia el nombre del proveedor indicado sin modificar la id.
  update(p: Proveedor) {
    this.set(this.getAll().map(x => x.idProveedor === p.idProveedor ? p : x));
  }

  // Se elimina un proveedor por id
  delete(idProveedor: number) {
    this.set(this.getAll().filter(x => x.idProveedor !== idProveedor));
  }
}
