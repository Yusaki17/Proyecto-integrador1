import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Header } from '../header/header';
import { Ubigeo } from '../../models/ubigeo';
import { UbigeoService } from '../../services/ubigeo';

@Component({
  selector: 'app-ubigeo',
  standalone: true,
  imports: [Header, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './ubigeo.html',
  styleUrls: ['./ubigeo.css'],
})
export class UbigeoComponent {
  private fb = inject(FormBuilder);
  private ubigeoService = inject(UbigeoService);

  ubigeos: Ubigeo[] = [];
  departamentos: Ubigeo[] = [];
  provincias: Ubigeo[] = [];
  distritos: Ubigeo[] = [];
  tituloModal = 'Nuevo Ubigeo';
  editId: number | null = null;

  form = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(2)]],
    tipo: [null as number | null, Validators.required],
    superior: [null as number | null],
  });

  @ViewChild('modal') modalRef!: ElementRef<HTMLDivElement>;
  private bsModal: any;

  ngOnInit() {
    this.listar();
  }

  listar() {
    this.ubigeoService.getAll().subscribe(x => {
      this.ubigeos = x;
      // Filtrar por tipo para los selects
      this.departamentos = x.filter(u => u.tipo === 1);
      this.provincias = x.filter(u => u.tipo === 2);
      this.distritos = x.filter(u => u.tipo === 3);
    });
  }

  abrirNuevo() {
    this.tituloModal = 'Nuevo Ubigeo';
    this.editId = null;
    this.form.reset();
    this.showModal();
  }

  abrirEditar(u: Ubigeo) {
    this.tituloModal = 'Editar Ubigeo';
    this.editId = u.idubigeo!;
    this.form.patchValue({
      nombre: u.nombre ?? '',
      tipo: u.tipo ?? null,
      superior: u.superior ?? null
    });
    this.onTipoChange(); // Actualizar lista de superiores
    this.showModal();
  }

  eliminar(id: number) {
    if (confirm('¿Eliminar ubigeo? Esto puede afectar registros relacionados.')) {
      this.ubigeoService.delete(id).subscribe(() => this.listar());
    }
  }

  // Método para actualizar select de superior según el tipo seleccionado
  onTipoChange() {
    const tipo = this.form.get('tipo')?.value;
    
    // Si es Departamento (tipo 1), no tiene superior
    if (tipo === 1) {
      this.form.get('superior')?.setValue(null);
      this.form.get('superior')?.disable();
    } else {
      this.form.get('superior')?.enable();
    }
  }

  // Obtener lista de ubigeos superiores según el tipo seleccionado
  getSuperioresDisponibles(): Ubigeo[] {
    const tipo = this.form.get('tipo')?.value;
    
    if (tipo === 1) {
      return []; // Departamentos no tienen superior
    } else if (tipo === 2) {
      return this.departamentos; // Provincias dependen de Departamentos
    } else if (tipo === 3) {
      return this.provincias; // Distritos dependen de Provincias
    }
    return [];
  }

  getTipoNombre(tipo: number): string {
    switch(tipo) {
      case 1: return 'Departamento';
      case 2: return 'Provincia';
      case 3: return 'Distrito';
      default: return 'Desconocido';
    }
  }

  guardar() {
    if (this.form.invalid) {
      alert('⚠️ Por favor completa todos los campos correctamente.');
      return;
    }

    const v = this.form.value;
    
    // Validar jerarquía
    if (v.tipo === 1 && v.superior) {
      alert('⚠️ Un Departamento no puede tener un superior.');
      return;
    }
    
    if ((v.tipo === 2 || v.tipo === 3) && !v.superior) {
      alert('⚠️ Una Provincia o Distrito debe tener un superior.');
      return;
    }

    const dto: Ubigeo = {
      idubigeo: this.editId ?? undefined,
      nombre: v.nombre!,
      tipo: v.tipo!,
      superior: v.superior || undefined
    };

    const obs = this.editId 
      ? this.ubigeoService.update(this.editId, dto)
      : this.ubigeoService.create(dto);

    obs.subscribe({
      next: _ => {
        alert(this.editId
          ? '✅ Ubigeo actualizado correctamente.'
          : '✅ Ubigeo registrado con éxito.');
        this.hideModal();
        this.listar();
      },
      error: (error) => {
        console.error('Error al guardar:', error);

        if (error.status === 409) {
          alert('⚠️ Ya existe un ubigeo con ese nombre en la misma jerarquía.');
        } else if (error.status === 400) {
          alert('⚠️ Datos inválidos. Revisa la jerarquía (Departamento → Provincia → Distrito).');
        } else {
          alert('❌ Ocurrió un error al guardar el ubigeo.');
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