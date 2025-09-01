
import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProveedoresService } from '../../../data/proveedores';
import { Proveedor } from '../../../models';

@Component({
  selector: 'app-proveedores-lista',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './proveedores-lista.html',
  styleUrls: ['./proveedores-lista.css'], 
})
export class ProveedoresListaComponent {
  q = '';
  nuevo = '';

  //Cargamos el listado inicial desde la memoria del navegador.
  constructor(private svc: ProveedoresService) {}

  //Devuelve los proveedores filtrados por nombre.
  get filtrados(): Proveedor[] {
    const q = this.q.trim().toLowerCase();
    return this.svc.getAll()
      .filter((x: Proveedor) => x.nombre.toLowerCase().includes(q))
      .sort((a: Proveedor, b: Proveedor) => a.nombre.localeCompare(b.nombre));
  };

  agregar() {
    const n = this.nuevo.trim();
    if (!n) return;
    this.svc.create(n);
    this.nuevo = '';
  }

  //Permite modificar y guardar el nombre de un proveedor
  guardar(p: Proveedor) {
    p.nombre = p.nombre.trim();
    if (p.nombre) this.svc.update(p);
  }

  borrar(id: number) { this.svc.delete(id); }

  // Resetea la lista de proveedores a sus valores iniciales
  reset() {
    localStorage.removeItem('proveedores');
    location.reload();
  }
}
