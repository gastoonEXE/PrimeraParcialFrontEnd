import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HORAS } from '../../../data/horarios';
import { turnosRepo } from '../../../data/turnos';
import { Proveedor, Producto, Turno, TurnoDetalle, Jaula } from '../../../models';
import { ProveedoresService } from '../../../data/proveedores';
import { productosRepo } from '../../../data/productos';
import { jaulasRepo } from '../../../data/jaulas';

type DetalleVM = { idProducto: number | null; cantidad: number | null };

@Component({
  selector: 'app-turnos-lista',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './turnos-lista.html',
  styleUrls: ['./turnos-lista.css']
})
export class TurnosListaComponent {
  HORAS = HORAS;

  // inicialización con datos predeterminados
  proveedores: Proveedor[] = [];
  productos: Producto[] = productosRepo.getAll();
  jaulas: Jaula[] = jaulasRepo.getAll();

  // despliega y ordena la lista en base a la fecha
  fechaFiltro = this.hoy();
  items = this.ordenar(turnosRepo.getByFecha(this.fechaFiltro));

  editId: number | null = null;
  fecha = this.hoy();
  horaIni = '07:00';
  horaFin = '07:30';
  idProveedor: number | null = null;
  detalles: DetalleVM[] = [{ idProducto: null, cantidad: null }];

  constructor(private proveedoresService: ProveedoresService) {
    this.proveedores = this.proveedoresService.getAll();
  }

  //Se extrae e imprime datos en cada columna
  nombreProveedor(id: number | null | undefined): string {
    if (id == null) return '';
    const idn = Number(id);
    const p = this.proveedores.find(x => x.idProveedor === idn);
    return p?.nombre ?? '';
  }
  nombreProducto(id: number | null | undefined): string {
    if (id == null) return '';
    const idn = Number(id);
    const p = this.productos.find(x => x.idProducto === idn);
    return p?.nombre ?? '';
  }
  nombreJaula(id: number | null | undefined): string {
    if (id == null) return '—';
    const idn = Number(id);
    const j = this.jaulas.find(x => x.idJaula === idn);
    return j?.nombre ?? '—';
  }

  //Filtrado en orden ascendente por Inicio Agendamiento (HH:mm)
  ordenar<T extends Turno>(rows: (T & { detalles: TurnoDetalle[] })[]) {
    
    return rows.slice().sort((a, b) =>
      a.horaInicioAgendamiento.localeCompare(b.horaInicioAgendamiento)
    );
  }

  // refresca nombres de productos y jaulas si cambiaron en Ejecución
  refrescarLista() {
    this.items = this.ordenar(turnosRepo.getByFecha(this.fechaFiltro));
    this.jaulas = jaulasRepo.getAll(); 
  }

  hoy(): string {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  }

  nuevo() {
    this.editId = 0;
    this.fecha = this.hoy();
    this.horaIni = '07:00';
    this.horaFin = '07:30';
    this.idProveedor = null;
    this.detalles = [{ idProducto: null, cantidad: null }];
  }

  editar(row: Turno & { detalles: TurnoDetalle[] }) {
    this.editId = row.idTurno;
    this.fecha = row.fecha;
    this.horaIni = row.horaInicioAgendamiento;
    this.horaFin = row.horaFinAgendamiento;
    this.idProveedor = row.idProveedor;
    this.detalles = row.detalles.map(d => ({ idProducto: d.idProducto, cantidad: d.cantidad }));
    if (this.detalles.length === 0) this.detalles = [{ idProducto: null, cantidad: null }];
  }

  cancelar() { this.editId = null; }

  addDetalle() { this.detalles.push({ idProducto: null, cantidad: null }); }
  rmDetalle(i: number) { this.detalles.splice(i, 1); if (this.detalles.length === 0) this.addDetalle(); }

  //Sentencias de validación que evitan que el usuario cree turnos sin llenar campos de hora, proveedor y productos
  validar(): string | null {
    if (!this.fecha) return 'Fecha requerida';
    if (!this.horaIni || !this.horaFin) return 'Horas requeridas';
    if (this.horaIni >= this.horaFin) return 'Hora inicio debe ser menor a hora fin';
    if (!this.idProveedor) return 'Proveedor requerido';
    const validos = this.detalles.filter(d => d.idProducto && d.cantidad && d.cantidad > 0);
    if (validos.length === 0) return 'Agregá al menos un producto con cantidad > 0';
    return null;
  }

  guardar() {
    const err = this.validar();
    if (err) { alert(err); return; }

    const cabBase = {
      fecha: this.fecha,
      horaInicioAgendamiento: this.horaIni,
      horaFinAgendamiento: this.horaFin,
      idProveedor: Number(this.idProveedor),  
      idJaula: null,
      horaInicioRecepcion: null,
      horaFinRecepcion: null
    };

    const dets = this.detalles
      .filter(d => d.idProducto && d.cantidad && d.cantidad > 0)
      .map(d => ({ idProducto: Number(d.idProducto), cantidad: d.cantidad! })); 

    if (this.editId === 0) {
      turnosRepo.add(cabBase, dets);
    } else if (this.editId) {
      const cab: Turno = { ...cabBase, idTurno: this.editId };
      turnosRepo.update(cab, dets);
    }

    this.cancelar();
    this.refrescarLista();
  }

  //Permite borrar un turno
  borrar(row: Turno) {
    if (confirm('¿Borrar el turno?')) {
      turnosRepo.remove(row.idTurno);
      this.refrescarLista();
    }
  }

  aplicarFiltroFecha() { this.refrescarLista(); }
}
