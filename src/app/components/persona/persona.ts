import { Component, OnInit, ViewChild, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Persona } from '../../models/persona';
import { PersonaService } from '../../services/persona';
import { Header } from '../header/header';

@Component({
  selector: 'app-persona',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule],
  templateUrl: './persona.html',
  styleUrl: './persona.css',
})
export class PersonaComponent implements OnInit {
  private fb = inject(FormBuilder);

  personas: Persona[] = [];
  tituloModal = 'Nueva Persona';
  editId: number | null = null;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    apellido: ['', [Validators.required, Validators.minLength(2)]],
    dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  constructor(private personaService: PersonaService) {}

  ngOnInit(): void {
    this.listar();
  }

  listar() {
    this.personaService.getAll().subscribe((res) => (this.personas = res));
  }

  abrirNuevo() {
    this.tituloModal = 'Nueva Persona';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(p: Persona) {
    this.tituloModal = 'Editar Persona';
    this.editId = p.idpersona!;
    this.form.patchValue({
      nombre: p.nombre,
      apellido: p.apellido,
      dni: p.dni,
    });
    this.showModal();
  }

  guardar() {
    if (this.form.invalid) {
      alert('Por favor completa todos los campos correctamente.');
      return;
    }

    const dto: Persona = {
      idpersona: this.editId || undefined,
      nombre: this.form.value.nombre!,
      apellido: this.form.value.apellido!,
      dni: this.form.value.dni!,
    };

    const obs = this.editId
      ? this.personaService.update(this.editId, dto)
      : this.personaService.create(dto);

    obs.subscribe({
      next: () => {
        alert(this.editId ? 'Persona actualizada correctamente.' : 'Persona registrada con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);
        alert('❌ Ocurrió un error al guardar la persona.');
      }
    });
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar persona?')) {
      this.personaService.delete(id).subscribe(() => this.listar());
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
