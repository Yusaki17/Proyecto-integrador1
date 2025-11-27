import { Component, OnInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Vehiculo } from '../../models/vehiculo';
import { VehiculoService } from '../../services/vehiculo';
import { Header } from '../header/header';

@Component({
  selector: 'app-vehiculo',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './vehiculo.html',
  styleUrl: './vehiculo.css',
})
export class VehiculoComponent implements OnInit {
  private fb = inject(FormBuilder);

  vehiculos: Vehiculo[] = [];
  tituloModal = 'Nuevo Vehículo';
  editId: number | null = null;

  form = this.fb.group({
    marca: ['', [Validators.required, Validators.minLength(2)]],
    placa: ['', [Validators.required, Validators.pattern(/^[A-Z0-9]{6,8}$/)]],
    modelo: ['', [Validators.required]],
    capacidad: ['', [Validators.required, Validators.min(0.1)]],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  constructor(private vehiculoService: VehiculoService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.vehiculoService.getAll().subscribe((res) => (this.vehiculos = res));
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Vehículo';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(v: Vehiculo) {
    this.tituloModal = 'Editar Vehículo';
    this.editId = v.idvehiculo!;
    this.form.patchValue({
      marca: v.marca,
      placa: v.placa,
      modelo: v.modelo,
      capacidad: v.capacidad?.toString(),
    });
    this.showModal();
  }

  guardar() {
    if (this.form.invalid) {
      alert('Por favor completa todos los campos correctamente.');
      return;
    }

    const dto: Vehiculo = {
      idvehiculo: this.editId || undefined,
      marca: this.form.value.marca!,
      placa: this.form.value.placa!,
      modelo: this.form.value.modelo!,
      capacidad: Number(this.form.value.capacidad!),
    };

    const obs = this.editId
      ? this.vehiculoService.update(this.editId, dto)
      : this.vehiculoService.create(dto);

    obs.subscribe({
      next: () => {
        alert(this.editId ? 'Vehículo actualizado correctamente.' : 'Vehículo registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);
        alert('❌ Ocurrió un error al guardar el vehículo.');
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar vehículo?')) {
      this.vehiculoService.delete(id).subscribe(() => this.listar());
    }
  }

  private showModal() {
    const m = this.modalRef.nativeElement;
    // @ts-ignore
    this.bsModal = new bootstrap.Modal(m);
    this.bsModal.show();
  }

  private hideModal() {
    if (this.bsModal) {
      this.bsModal.hide();
    }
  }
}
