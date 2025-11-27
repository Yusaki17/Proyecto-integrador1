import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { Servicio } from '../../models/servicio';
import { Cliente } from '../../models/cliente';
import { Usuario } from '../../models/usuario';
import { Estado } from '../../models/estado';
import { ServicioService } from '../../services/servicio';
import { ClienteService } from '../../services/cliente';
import { UsuarioService } from '../../services/usuario';
import { EstadoService } from '../../services/estado';

@Component({
  selector: 'app-servicio',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './servicio.html',
  styleUrls: ['./servicio.css'],
})
export class ServicioComponent {
  private fb = inject(FormBuilder);
  private servicioService = inject(ServicioService);
  private clienteService = inject(ClienteService);
  private usuarioService = inject(UsuarioService);
  private estadoService = inject(EstadoService);

  servicios: Servicio[] = [];
  clientes: Cliente[] = [];
  usuarios: Usuario[] = [];
  estados: Estado[] = [];
  tituloModal = 'Nuevo Servicio';
  editId: number | null = null;

  form = this.fb.group({
    idcliente: [null as number | null, Validators.required],
    idusuario: [null as number | null, Validators.required],
    fecha: ['', Validators.required],
    totalM3: ['', [Validators.required, Validators.min(0.01)]],
    idestado: [null as number | null, Validators.required],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  ngOnInit() {
    this.listar();
    this.clienteService.getAll().subscribe(x => this.clientes = x);
    this.usuarioService.getAll().subscribe(x => this.usuarios = x);
    this.estadoService.getAll().subscribe(x => this.estados = x);
  }

  listar() {
    this.servicioService.getAll().subscribe(x => this.servicios = x);
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Servicio';
    this.editId = null;
    // Establecer fecha actual por defecto
    const hoy = new Date().toISOString().split('T')[0];
    this.form.reset({ fecha: hoy });
    this.showModal();
  }

  abrirEditar(s: Servicio) {
    this.tituloModal = 'Editar Servicio';
    this.editId = s.idservicio!;
    
    // Convertir fecha a formato YYYY-MM-DD para input type="date"
    const fechaFormato = s.fecha ? new Date(s.fecha).toISOString().split('T')[0] : '';
    
    this.form.patchValue({
      idcliente: s.idcliente ?? null,
      idusuario: s.idusuario ?? null,
      fecha: fechaFormato,
      totalM3: s.totalM3?.toString() ?? '',
      idestado: s.idestado ?? null
    });
    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar servicio?')) {
      this.servicioService.delete(id).subscribe(() => this.listar());
    }
  }

  guardar() {
    if (this.form.invalid) {
      alert('⚠️ Por favor completa todos los campos correctamente.');
      return;
    }

    const v = this.form.value;
    const dto: Servicio = {
      idservicio: this.editId ?? undefined,
      idcliente: v.idcliente!,
      idusuario: v.idusuario!,
      fecha: new Date(v.fecha!),
      totalM3: Number(v.totalM3!),
      idestado: v.idestado!
    };

    const obs = this.editId 
      ? this.servicioService.update(this.editId, dto)
      : this.servicioService.create(dto);

    obs.subscribe({
      next: _ => {
        alert(this.editId
          ? '✅ Servicio actualizado correctamente.'
          : '✅ Servicio registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);

        if (error.status === 400) {
          alert('⚠️ Datos inválidos. Revisa los campos ingresados.');
        } else {
          alert('❌ Ocurrió un error al guardar el servicio.');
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