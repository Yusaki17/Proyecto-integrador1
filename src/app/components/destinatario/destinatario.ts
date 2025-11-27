import { Component, OnInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Destinatario } from '../../models/destinatario';
import { DestinatarioService } from '../../services/destinatario';
import { Header } from '../header/header';

@Component({
  selector: 'app-destinatario',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './destinatario.html',
  styleUrl: './destinatario.css',
})
export class DestinatarioComponent implements OnInit {
  private fb = inject(FormBuilder);

  destinatarios: Destinatario[] = [];
  tituloModal = 'Nuevo Destinatario';
  editId: number | null = null;

  form = this.fb.group({
    direccion: ['', [Validators.required]],
    telefono: ['', [Validators.required, Validators.pattern(/^\d{7,15}$/)]],
    contacto: ['', [Validators.required]],
    codigoDestinatario: ['', [Validators.required, Validators.maxLength(10)]],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  constructor(private destinatarioService: DestinatarioService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.destinatarioService.getAll().subscribe((res) => (this.destinatarios = res));
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Destinatario';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(d: Destinatario) {
    this.tituloModal = 'Editar Destinatario';
    this.editId = d.iddestino!;
    this.form.patchValue({
      direccion: d.direccion,
      telefono: d.telefono,
      contacto: d.contacto,
      codigoDestinatario: d.codigoDestinatario,
    });
    this.showModal();
  }

  guardar() {
    if (this.form.invalid) {
      alert('Por favor completa todos los campos correctamente.');
      return;
    }

    const dto: Destinatario = {
      iddestino: this.editId || undefined,
      direccion: this.form.value.direccion!,
      telefono: this.form.value.telefono!,
      contacto: this.form.value.contacto!,
      codigoDestinatario: this.form.value.codigoDestinatario!,
    };

    const obs = this.editId
      ? this.destinatarioService.update(this.editId, dto)
      : this.destinatarioService.create(dto);

    obs.subscribe({
      next: () => {
        alert(this.editId ? 'Destinatario actualizado correctamente.' : 'Destinatario registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);
        alert('❌ Ocurrió un error al guardar el destinatario.');
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar destinatario?')) {
      this.destinatarioService.delete(id).subscribe(() => this.listar());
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