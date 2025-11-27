import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { Chofer } from '../../models/chofer';
import { Persona } from '../../models/persona';
import { ChoferService } from '../../services/chofer';
import { PersonaService } from '../../services/persona';

@Component({
  selector: 'app-chofer',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './chofer.html',
  styleUrls: ['./chofer.css'],
})
export class ChoferComponent {
  private fb = inject(FormBuilder);
  private choferService = inject(ChoferService);
  private personaService = inject(PersonaService);

  choferes: Chofer[] = [];
  personas: Persona[] = [];
  tituloModal = 'Nuevo Chofer';
  editId: number | null = null;

  form = this.fb.group({
    idpersona: [null as number | null, Validators.required],
    licencia: ['', [Validators.required, Validators.minLength(5)]],
    antecedentes: ['', Validators.required],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  ngOnInit() {
    this.listar();
    this.personaService.getAll().subscribe(x => this.personas = x);
  }

  listar() {
    this.choferService.getAll().subscribe(x => this.choferes = x);
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Chofer';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(c: Chofer) {
    this.tituloModal = 'Editar Chofer';
    this.editId = c.idchofer!;
    this.form.patchValue({
      idpersona: c.idpersona ?? null,
      licencia: c.licencia ?? '',
      antecedentes: c.antecedentes ?? ''
    });
    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar chofer?')) {
      this.choferService.delete(id).subscribe(() => this.listar());
    }
  }

  guardar() {
    if (this.form.invalid) {
      alert('⚠️ Por favor completa todos los campos correctamente.');
      return;
    }

    const v = this.form.value;
    const dto: Chofer = {
      idchofer: this.editId ?? undefined,
      idpersona: v.idpersona!,
      licencia: v.licencia!,
      antecedentes: v.antecedentes!
    };

    const obs = this.editId 
      ? this.choferService.update(this.editId, dto)
      : this.choferService.create(dto);

    obs.subscribe({
      next: _ => {
        alert(this.editId
          ? '✅ Chofer actualizado correctamente.'
          : '✅ Chofer registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);

        if (error.status === 409) {
          alert('⚠️ Esta persona ya está registrada como chofer.');
        } else if (error.status === 400) {
          alert('⚠️ Datos inválidos. Revisa los campos ingresados.');
        } else {
          alert('❌ Ocurrió un error al guardar el chofer.');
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
