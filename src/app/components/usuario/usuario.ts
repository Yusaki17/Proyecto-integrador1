import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { Usuario } from '../../models/usuario';
import { Persona } from '../../models/persona';
import { UsuarioService } from '../../services/usuario';
import { PersonaService } from '../../services/persona';

@Component({
  selector: 'app-usuario',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './usuario.html',
  styleUrls: ['./usuario.css'],
})
export class UsuarioComponent {
  private fb = inject(FormBuilder);
  private usuarioService = inject(UsuarioService);
  private personaService = inject(PersonaService);

  usuarios: Usuario[] = [];
  personas: Persona[] = [];
  tituloModal = 'Nuevo Usuario';
  editId: number | null = null;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(4)]],
    contraseña: ['', [Validators.required, Validators.minLength(6)]],
    idpersona: [null as number | null, Validators.required],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  ngOnInit() {
    this.listar();
    this.personaService.getAll().subscribe(x => this.personas = x);
  }

  listar() {
    this.usuarioService.getAll().subscribe(x => this.usuarios = x);
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Usuario';
    this.editId = null;
    this.form.reset();
    // Restaurar validación de contraseña para nuevo usuario
    this.form.get('contraseña')?.setValidators([Validators.required, Validators.minLength(6)]);
    this.form.get('contraseña')?.updateValueAndValidity();
    this.showModal();
  }

  abrirEditar(u: Usuario) {
    this.tituloModal = 'Editar Usuario';
    this.editId = u.idusuario!;
    this.form.patchValue({
      nombre: u.nombre ?? '',
      contraseña: '', // No mostrar contraseña por seguridad
      idpersona: u.idpersona ?? null
    });
    // Hacer contraseña opcional al editar (solo si se quiere cambiar)
    this.form.get('contraseña')?.clearValidators();
    this.form.get('contraseña')?.updateValueAndValidity();
    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar usuario?')) {
      this.usuarioService.delete(id).subscribe(() => this.listar());
    }
  }

  guardar() {
    if (this.form.invalid) {
      alert('⚠️ Por favor completa todos los campos correctamente.');
      return;
    }

    const v = this.form.value;
    const dto: Usuario = {
      idusuario: this.editId ?? undefined,
      nombre: v.nombre!,
      contraseña: v.contraseña || undefined, // Solo enviar si tiene valor
      idpersona: v.idpersona!
    };

    const obs = this.editId 
      ? this.usuarioService.update(this.editId, dto)
      : this.usuarioService.create(dto);

    obs.subscribe({
      next: _ => {
        alert(this.editId
          ? '✅ Usuario actualizado correctamente.'
          : '✅ Usuario registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);

        if (error.status === 409 || error.error?.message?.includes('nombre')) {
          alert('⚠️ El nombre de usuario ya está registrado.');
        } else if (error.status === 400) {
          alert('⚠️ Datos inválidos. Revisa los campos ingresados.');
        } else {
          alert('❌ Ocurrió un error al guardar el usuario. El nombre de usuario debe ser único.');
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