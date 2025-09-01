import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { productosRepo } from '../../../data/productos';
import { Producto } from '../../../models';

@Component({
  selector: 'app-productos-lista',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './productos-lista.html',
  styleUrls: ['./productos-lista.css']
})
export class ProductosListaComponent {
  filtro = '';
  editId: number | null = null;
  nombre = '';
  items: Producto[] = [];

  constructor() { this.refrescar(); }

  // Devuelve los productos filtrados por nombre 
  get filtrados(): Producto[] {
    const f = this.filtro.trim().toLowerCase();
    return this.items.filter(x => x.nombre.toLowerCase().includes(f));
  }

  refrescar() { this.items = productosRepo.getAll(); }

  // Abre el formulario para crear un producto nuevo
  nuevo() {
    this.editId = 0;
    this.nombre = '';
  }
  editar(p: Producto) {
    this.editId = p.idProducto;
    this.nombre = p.nombre;
  }

  cancelar() { this.editId = null; this.nombre = ''; }

  guardar() {
    const n = this.nombre.trim();
    if (!n) return;
    if (this.editId === 0) {
      productosRepo.add(n);
    } else if (this.editId) {
      productosRepo.update(this.editId, n);
    }
    this.cancelar();
    this.refrescar();
  }

  // Borra el producto seleccionado, pidiendo antes confirmación al usuario.
  borrar(p: Producto) {
    if (confirm(`¿Borrar producto "${p.nombre}"?`)) {
      productosRepo.remove(p.idProducto);
      this.refrescar();
    }
  }

  reset() {
    if (confirm('¿Reiniciar productos a valores por defecto?')) {
      productosRepo.reset();
      this.refrescar();
    }
  }
}
