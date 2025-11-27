import { Component, OnInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Almacen } from '../../models/almacen';
import { AlmacenService } from '../../services/almacen';
import { Header } from '../header/header';

@Component({
  selector: 'app-almacen',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './almacen.html',
  styleUrl: './almacen.css',
})
export class AlmacenComponent implements OnInit {
  private fb = inject(FormBuilder);

  almacenes: Almacen[] = [];
  tituloModal = 'Nuevo Almacén';
  editId: number | null = null;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    direccion: ['', [Validators.required, Validators.minLength(5)]],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  constructor(private almacenService: AlmacenService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.almacenService.getAll().subscribe((res) => (this.almacenes = res));
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Almacén';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(a: Almacen) {
    this.tituloModal = 'Editar Almacén';
    this.editId = a.idalmacen!;
    this.form.patchValue({
      nombre: a.nombre,
      direccion: a.direccion,
    });
    this.showModal();
  }

  guardar() {
    if (this.form.invalid) {
      alert('Por favor completa todos los campos correctamente.');
      return;
    }

    const dto: Almacen = {
      idalmacen: this.editId || undefined,
      nombre: this.form.value.nombre!,
      direccion: this.form.value.direccion!,
    };

    const obs = this.editId
      ? this.almacenService.update(this.editId, dto)
      : this.almacenService.create(dto);

    obs.subscribe({
      next: () => {
        alert(this.editId ? 'Almacén actualizado correctamente.' : 'Almacén registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);
        alert('❌ Ocurrió un error al guardar el almacén.');
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar almacén?')) {
      this.almacenService.delete(id).subscribe(() => this.listar());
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