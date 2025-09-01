import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { turnosRepo } from '../../../data/turnos';
import { jaulasRepo } from '../../../data/jaulas';
import { ProveedoresService } from '../../../data/proveedores';
import { productosRepo } from '../../../data/productos';
import { Turno, TurnoDetalle, Jaula, Proveedor, Producto } from '../../../models';

@Component({
  selector: 'app-recepcion-lista',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './recepcion-lista.html',
  styleUrls: ['./recepcion-lista.css']
})
export class RecepcionListaComponent {
  fecha = this.hoy();

  items = this.ordenar(turnosRepo.getByFecha(this.fecha));
  jaulas: Jaula[] = jaulasRepo.getAll();
  proveedores: Proveedor[] = [];
  productos: Producto[] = productosRepo.getAll();

  // selección de jaula por turno (idTurno -> idJaula)
  seleccion: Record<number, number | null | undefined> = {};

  // modal de detalles
  modalAbierto = false;
  detallesSeleccionados: TurnoDetalle[] = [];
  modalTitulo = '';

  constructor(private proveedoresService: ProveedoresService) {
    this.proveedores = this.proveedoresService.getAll();
  }

  nombreProveedor(id: number | null | undefined): string {
    if (id == null) return '';
    const p = this.proveedores.find(x => x.idProveedor === Number(id));
    return p?.nombre ?? '';
  }
  nombreProducto(id: number | null | undefined): string {
    if (id == null) return '';
    const p = this.productos.find(x => x.idProducto === Number(id));
    return p?.nombre ?? '';
  }
  nombreJaula(id: number | null | undefined): string {
    if (id == null) return '';
    const j = this.jaulas.find(x => x.idJaula === Number(id));
    return j?.nombre ?? '';
  }

  //Despliega el estado actual de una Ejecución
  estado(t: Turno): 'Pendiente' | 'En recepción' | 'Completado' {
    if (!t.horaInicioRecepcion) return 'Pendiente';
    if (t.horaInicioRecepcion && !t.horaFinRecepcion) return 'En recepción';
    return 'Completado';
  }

  hoy(): string {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  }
  nowHHMM(): string {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    return `${hh}:${mm}`;
  }

  //Filtrado en orden ascendente por Inicio Agendamiento (HH:mm)
  ordenar<T extends Turno>(rows: (T & { detalles: TurnoDetalle[] })[]) {
    
    return rows.slice().sort((a, b) =>
      a.horaInicioAgendamiento.localeCompare(b.horaInicioAgendamiento)
    );
  }

  aplicarFiltro() {
    this.items = this.ordenar(turnosRepo.getByFecha(this.fecha));
    this.jaulas = jaulasRepo.getAll();
  }

  libres(): Jaula[] { return this.jaulas.filter(j => j.enUso === 'N'); }

  iniciarConSeleccion(t: Turno & { detalles: TurnoDetalle[] }) {
    const id = this.seleccion[t.idTurno] || null;
    this.iniciar(t, id);
  }

  iniciar(t: Turno & { detalles: TurnoDetalle[] }, idJaula: number | null) {
    if (!idJaula) { alert('Seleccioná una jaula libre'); return; }
    turnosRepo.setInicioRecepcion(t.idTurno, this.nowHHMM(), idJaula);
    jaulasRepo.toggleUso(idJaula, 'S');
    this.aplicarFiltro();
  }

  finalizar(t: Turno & { detalles: TurnoDetalle[] }) {
    if (!t.idJaula) { alert('El turno no tiene jaula asignada'); return; }
    turnosRepo.setFinRecepcion(t.idTurno, this.nowHHMM());
    jaulasRepo.toggleUso(t.idJaula, 'N');
    this.aplicarFiltro();
  }

  // modal de detalles
  verDetalles(t: Turno & { detalles: TurnoDetalle[] }) {
    this.detallesSeleccionados = t.detalles;
    this.modalTitulo = `Detalles del Turno #${t.idTurno}`;
    this.modalAbierto = true;
  }
  cerrarDetalles() {
    this.modalAbierto = false;
    this.detallesSeleccionados = [];
    this.modalTitulo = '';
  }
}
