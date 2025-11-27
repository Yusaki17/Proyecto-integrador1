import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Header } from "../header/header";

import { DetalleServicio } from '../../models/detalle-servicio';
import { Estado } from '../../models/estado';
import { ServicioVehiculo } from '../../models/servicio-vehiculo';
import { Ubigeo } from '../../models/ubigeo';

import { DetalleServicioService } from '../../services/detalle-servicio';
import { EstadoService } from '../../services/estado';
import { ServicioVehiculoService } from '../../services/servicio-vehiculo';
import { UbigeoService } from '../../services/ubigeo';

@Component({
  selector: 'app-detalle-servicio',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './detalle-servicio.html',
  styleUrls: ['./detalle-servicio.css']
})
export class DetalleServicioComponent {

  private fb = inject(FormBuilder);
  private service = inject(DetalleServicioService);
  private estadoService = inject(EstadoService);
  private servicioVehiculoService = inject(ServicioVehiculoService);
  private ubigeoService = inject(UbigeoService);

  detalles: DetalleServicio[] = [];
  estados: Estado[] = [];
  servicios: ServicioVehiculo[] = [];
  ubigeos: Ubigeo[] = [];

  tituloModal = 'Nuevo Detalle Servicio';
  editId: number | null = null;

  form = this.fb.group({
  iddestino: [null as number | null, Validators.required],
  idservicioVehiculos: [null as number | null, Validators.required],
  ventanaHI: [null as string | null, Validators.required],
  ventanaHF: [null as string | null, Validators.required],
  observaciones: [''],
  mDistribuidos: [0, [Validators.required, Validators.min(0)]], // ✅ number
  idestado: [null as number | null, Validators.required],
  idubigeo: [null as number | null, Validators.required]
});


  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  ngOnInit() {
    this.listar();

    this.estadoService.getAll().subscribe(e => this.estados = e);
    this.servicioVehiculoService.getAll().subscribe(s => this.servicios = s);
    this.ubigeoService.getAll().subscribe(u => this.ubigeos = u);
  }

  listar() {
    this.service.getAll().subscribe(r => this.detalles = r);
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Detalle Servicio';
    this.editId = null;
    this.form.reset({
      iddestino: null,
      idservicioVehiculos: null,
      ventanaHI: '',
      ventanaHF: '',
      observaciones: '',
      mDistribuidos: 0,
      idestado: null,
      idubigeo: null
    });
    this.showModal();
  }

  abrirEditar(d: DetalleServicio) {
    this.tituloModal = 'Editar Detalle Servicio';
    this.editId = d.iddetalleServicio ?? null;

  this.form.patchValue({
  iddestino: d.iddestino ?? null,
  idservicioVehiculos: d.idservicioVehiculos ?? null,
  ventanaHI: d.ventanaHI ? this.toInputDateTime(d.ventanaHI) : null,
  ventanaHF: d.ventanaHF ? this.toInputDateTime(d.ventanaHF) : null,
  observaciones: d.observaciones ?? '',
  mDistribuidos: d.mDistribuidos ?? 0,
  idestado: d.idestado ?? null,
  idubigeo: d.idubigeo ?? null
});


    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar detalle servicio?')) {
      this.service.delete(id).subscribe(() => this.listar());
    }
  }

  guardar() {
    if (this.form.invalid) return;

    const dto: DetalleServicio = this.form.value as DetalleServicio;

    const obs = this.editId
      ? this.service.update(this.editId, dto)
      : this.service.create(dto);

    obs.subscribe(() => {
      this.hideModal();
      this.listar();
    });
  }

  private toInputDateTime(fecha?: Date) {
    if (!fecha) return '';
    const d = new Date(fecha);
    return d.toISOString().slice(0, 16); // formato datetime-local
  }

  private showModal() {
    // @ts-ignore
    this.bsModal = new bootstrap.Modal(this.modalRef.nativeElement);
    this.bsModal.show();
  }

  private hideModal() {
    this.bsModal?.hide();
  }
}
