import { Component, OnInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Estado } from '../../models/estado';
import { EstadoService } from '../../services/estado';
import { Header } from '../header/header';

@Component({
  selector: 'app-estado',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './estado.html',
  styleUrl: './estado.css',
})
export class EstadoComponent implements OnInit {
  private fb = inject(FormBuilder);

  estados: Estado[] = [];
  tituloModal = 'Nuevo Estado';
  editId: number | null = null;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  constructor(private estadoService: EstadoService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.estadoService.getAll().subscribe((res) => (this.estados = res));
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Estado';
    this.editId = null;
    this.form.reset({ nombre: '' });
    this.showModal();
  }

  abrirEditar(e: Estado) {
    this.tituloModal = 'Editar Estado';
    this.editId = e.idestado!;
    this.form.patchValue({
      nombre: e.nombre,
    });
    this.showModal();
  }

  guardar() {
    if (this.form.invalid) {
      alert('Por favor completa todos los campos correctamente.');
      return;
    }

    const dto: Estado = {
      idestado: this.editId || undefined,
      nombre: this.form.value.nombre!,
    };

    const obs = this.editId
      ? this.estadoService.update(this.editId, dto)
      : this.estadoService.create(dto);

    obs.subscribe({
      next: () => {
        alert(this.editId ? 'Estado actualizado correctamente.' : 'Estado registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);
        alert('❌ Ocurrió un error al guardar el estado.');
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar estado?')) {
      this.estadoService.delete(id).subscribe(() => this.listar());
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
