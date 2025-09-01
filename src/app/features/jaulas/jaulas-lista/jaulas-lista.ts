import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { jaulasRepo } from '../../../data/jaulas';
import { Jaula } from '../../../models';

@Component({
  selector: 'app-jaulas-lista',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jaulas-lista.html',
  styleUrls: ['./jaulas-lista.css']
})
export class JaulasListaComponent {
  filtro = '';
  editId: number | null = null;
  nombre = '';
  items: Jaula[] = [];

  // Se carga el repositorio/servicio con valores iniciales
  constructor() { this.refrescar(); }

  get filtrados(): Jaula[] {
    const f = this.filtro.trim().toLowerCase();
    return this.items.filter(x => x.nombre.toLowerCase().includes(f));
  }

  //Se actualiza la lista desde la memoria y aplica filtro/orden.
  refrescar() { this.items = jaulasRepo.getAll(); }

  nuevo() { this.editId = 0; this.nombre = ''; }
  editar(j: Jaula) { this.editId = j.idJaula; this.nombre = j.nombre; }

  //// Cierra el editor sin guardar cambios.
  cancelar() { this.editId = null; this.nombre = ''; }

  guardar() {
    const n = this.nombre.trim();
    if (!n) return;
    if (this.editId === 0) jaulasRepo.add(n);
    else if (this.editId) jaulasRepo.update(this.editId, n);
    this.cancelar(); this.refrescar();
  }

  borrar(j: Jaula) {
    if (confirm(`¿Borrar jaula "${j.nombre}"?`)) {
      jaulasRepo.remove(j.idJaula);
      this.refrescar();
    }
  }

  //Permite cambiar manualmente el estado de la jaula, mientras que en uso normal este estado lo actualiza Recepción al iniciar/finalizar
  marcarUso(j: Jaula, enUso: 'S' | 'N') {
    jaulasRepo.toggleUso(j.idJaula, enUso);
    this.refrescar();
  }

  reset() {
    if (confirm('¿Reiniciar jaulas a valores por defecto?')) {
      jaulasRepo.reset();
      this.refrescar();
    }
  }
}
