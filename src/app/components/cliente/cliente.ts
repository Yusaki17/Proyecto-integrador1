import { Component, OnInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Cliente } from '../../models/cliente';
import { ClienteService } from '../../services/cliente';
import { Header } from '../header/header';

@Component({
  selector: 'app-cliente',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './cliente.html',
  styleUrl: './cliente.css',
})
export class ClienteComponent implements OnInit {
  private fb = inject(FormBuilder);

  clientes: Cliente[] = [];
  tituloModal = 'Nuevo Cliente';
  editId: number | null = null;

  form = this.fb.group({
    ruc: ['', [Validators.required, Validators.pattern(/^\d{11}$/)]],
    razonSocial: ['', [Validators.required, Validators.minLength(3)]],
    direccion: ['', [Validators.required]],
    telefono: ['', [Validators.required, Validators.pattern(/^\d{7,15}$/)]],
    representanteLegal: ['', [Validators.required]],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  constructor(private clienteService: ClienteService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.clienteService.getAll().subscribe((res) => (this.clientes = res));
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Cliente';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(c: Cliente) {
    this.tituloModal = 'Editar Cliente';
    this.editId = c.idcliente!;
    this.form.patchValue({
      ruc: c.ruc,
      razonSocial: c.razonSocial,
      direccion: c.direccion,
      telefono: c.telefono,
      representanteLegal: c.representanteLegal,
    });
    this.showModal();
  }

  guardar() {
    if (this.form.invalid) {
      alert('Por favor completa todos los campos correctamente.');
      return;
    }

    const dto: Cliente = {
      idcliente: this.editId || undefined,
      ruc: this.form.value.ruc!,
      razonSocial: this.form.value.razonSocial!,
      direccion: this.form.value.direccion!,
      telefono: this.form.value.telefono!,
      representanteLegal: this.form.value.representanteLegal!,
    };

    const obs = this.editId
      ? this.clienteService.update(this.editId, dto)
      : this.clienteService.create(dto);

    obs.subscribe({
      next: () => {
        alert(this.editId ? 'Cliente actualizado correctamente.' : 'Cliente registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);
        alert('❌ Ocurrió un error al guardar el cliente.');
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar cliente?')) {
      this.clienteService.delete(id).subscribe(() => this.listar());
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