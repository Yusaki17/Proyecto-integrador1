import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { UbicacionGPS } from '../../models/ubicacion-gps';
import { ServicioVehiculo } from '../../models/servicio-vehiculo';
import { DetalleServicio } from '../../models/detalle-servicio';
import { UbicacionGPSService } from '../../services/ubicacion-gps';
import { ServicioVehiculoService } from '../../services/servicio-vehiculo';
import { DetalleServicioService } from '../../services/detalle-servicio';

@Component({
  selector: 'app-ubicacion-gps',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './ubicacion-gps.html',
  styleUrls: ['./ubicacion-gps.css'],
})
export class UbicacionGPSComponent {
  private fb = inject(FormBuilder);
  private ubicacionGPSService = inject(UbicacionGPSService);
  private servicioVehiculoService = inject(ServicioVehiculoService);
  private detalleServicioService = inject(DetalleServicioService);

  ubicacionesGPS: UbicacionGPS[] = [];
  servicioVehiculos: ServicioVehiculo[] = [];
  detalleServicios: DetalleServicio[] = [];
  tituloModal = 'Nueva Ubicación GPS';
  editId: number | null = null;

  form = this.fb.group({
    distrito: ['', Validators.required],
    cordenadas: ['', [Validators.required, Validators.pattern(/^-?\d+\.?\d*,-?\d+\.?\d*$/)]],
    ubicacion: ['', Validators.required],
    idservicioVehiculo: [null as number | null, Validators.required],
    iddetalleServicio: [null as number | null],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  ngOnInit() {
    this.listar();
    this.servicioVehiculoService.getAll().subscribe(x => this.servicioVehiculos = x);
    this.detalleServicioService.getAll().subscribe(x => this.detalleServicios = x);
  }

  listar() {
    this.ubicacionGPSService.getAll().subscribe(x => this.ubicacionesGPS = x);
  }

  abrirNuevo() {
    this.tituloModal = 'Nueva Ubicación GPS';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(ug: UbicacionGPS) {
    this.tituloModal = 'Editar Ubicación GPS';
    this.editId = ug.idubicacionGps!;
    this.form.patchValue({
      distrito: ug.distrito ?? '',
      cordenadas: ug.cordenadas ?? '',
      ubicacion: ug.ubicacion ?? '',
      idservicioVehiculo: ug.idservicioVehiculo ?? null,
      iddetalleServicio: ug.iddetalleServicio ?? null
    });
    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar ubicación GPS?')) {
      this.ubicacionGPSService.delete(id).subscribe(() => this.listar());
    }
  }

  guardar() {
    if (this.form.invalid) {
      alert('⚠️ Por favor completa todos los campos correctamente. Las coordenadas deben estar en formato: latitud,longitud (Ej: -12.0464,-77.0428)');
      return;
    }

    const v = this.form.value;
    const dto: UbicacionGPS = {
      idubicacionGps: this.editId ?? undefined,
      distrito: v.distrito!,
      cordenadas: v.cordenadas!,
      ubicacion: v.ubicacion!,
      idservicioVehiculo: v.idservicioVehiculo!,
      iddetalleServicio: v.iddetalleServicio || undefined
    };

    const obs = this.editId 
      ? this.ubicacionGPSService.update(this.editId, dto)
      : this.ubicacionGPSService.create(dto);

    obs.subscribe({
      next: _ => {
        alert(this.editId
          ? '✅ Ubicación GPS actualizada correctamente.'
          : '✅ Ubicación GPS registrada con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);

        if (error.status === 400) {
          alert('⚠️ Datos inválidos. Verifica el formato de las coordenadas (latitud,longitud).');
        } else {
          alert('❌ Ocurrió un error al guardar la ubicación GPS.');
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