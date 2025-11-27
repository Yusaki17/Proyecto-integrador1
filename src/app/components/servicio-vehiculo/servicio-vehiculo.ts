import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { ServicioVehiculo } from '../../models/servicio-vehiculo';
import { Servicio } from '../../models/servicio';
import { Vehiculo } from '../../models/vehiculo';
import { Chofer } from '../../models/chofer';
import { Almacen } from '../../models/almacen';
import { ServicioVehiculoService } from '../../services/servicio-vehiculo';
import { ServicioService } from '../../services/servicio';
import { VehiculoService } from '../../services/vehiculo';
import { ChoferService } from '../../services/chofer';
import { AlmacenService } from '../../services/almacen';

@Component({
  selector: 'app-servicio-vehiculo',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './servicio-vehiculo.html',
  styleUrls: ['./servicio-vehiculo.css'],
})
export class ServicioVehiculoComponent {
  private fb = inject(FormBuilder);
  private servicioVehiculoService = inject(ServicioVehiculoService);
  private servicioService = inject(ServicioService);
  private vehiculoService = inject(VehiculoService);
  private choferService = inject(ChoferService);
  private almacenService = inject(AlmacenService);

  servicioVehiculos: ServicioVehiculo[] = [];
  servicios: Servicio[] = [];
  vehiculos: Vehiculo[] = [];
  choferes: Chofer[] = [];
  almacenes: Almacen[] = [];
  tituloModal = 'Asignar Vehículo a Servicio';
  editId: number | null = null;

  form = this.fb.group({
    idservicio: [null as number | null, Validators.required],
    idvehiculo: [null as number | null, Validators.required],
    idchofer: [null as number | null, Validators.required],
    idalmacen: [null as number | null, Validators.required],
    m3Arecoger: ['', [Validators.required, Validators.min(0.01)]],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  ngOnInit() {
    this.listar();
    this.servicioService.getAll().subscribe(x => this.servicios = x);
    this.vehiculoService.getAll().subscribe(x => this.vehiculos = x);
    this.choferService.getAll().subscribe(x => this.choferes = x);
    this.almacenService.getAll().subscribe(x => this.almacenes = x);
  }

  listar() {
    this.servicioVehiculoService.getAll().subscribe(x => this.servicioVehiculos = x);
  }

  abrirNuevo() {
    this.tituloModal = 'Asignar Vehículo a Servicio';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(sv: ServicioVehiculo) {
    this.tituloModal = 'Editar Asignación de Vehículo';
    this.editId = sv.idservicioVehiculo!;
    this.form.patchValue({
      idservicio: sv.idservicio ?? null,
      idvehiculo: sv.idvehiculo ?? null,
      idchofer: sv.idchofer ?? null,
      idalmacen: sv.idalmacen ?? null,
      m3Arecoger: sv.m3Arecoger?.toString() ?? ''
    });
    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar asignación de vehículo?')) {
      this.servicioVehiculoService.delete(id).subscribe(() => this.listar());
    }
  }

  guardar() {
    if (this.form.invalid) {
      alert('⚠️ Por favor completa todos los campos correctamente.');
      return;
    }

    const v = this.form.value;
    const dto: ServicioVehiculo = {
      idservicioVehiculo: this.editId ?? undefined,
      idservicio: v.idservicio!,
      idvehiculo: v.idvehiculo!,
      idchofer: v.idchofer!,
      idalmacen: v.idalmacen!,
      m3Arecoger: Number(v.m3Arecoger!)
    };

    const obs = this.editId 
      ? this.servicioVehiculoService.update(this.editId, dto)
      : this.servicioVehiculoService.create(dto);

    obs.subscribe({
      next: _ => {
        alert(this.editId
          ? '✅ Asignación actualizada correctamente.'
          : '✅ Vehículo asignado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);

        if (error.status === 409) {
          alert('⚠️ Este vehículo ya está asignado a este servicio.');
        } else if (error.status === 400) {
          alert('⚠️ Datos inválidos. Revisa los campos ingresados.');
        } else {
          alert('❌ Ocurrió un error al guardar la asignación.');
        }
      }
    });
  }

  private showModal() {
    // @ts-ignore
    this.bsModal = new bootstrap.Modal(this.modalRef.nativeElement);
    this.bsModal.show();
  }

  private hideModal() {
    if (this.bsModal) { this.bsModal.hide(); }
  }
}
