import { RouterModule, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { AlmacenComponent } from './components/almacen/almacen';
import { ChoferComponent } from './components/chofer/chofer';
import { ClienteComponent } from './components/cliente/cliente';
import { DestinatarioComponent } from './components/destinatario/destinatario';
import { DetalleServicioComponent } from './components/detalle-servicio/detalle-servicio';
import { EstadoComponent } from './components/estado/estado';
import { PersonaComponent } from './components/persona/persona';
import { ServicioVehiculoComponent } from './components/servicio-vehiculo/servicio-vehiculo';
import { ServicioComponent } from './components/servicio/servicio';
import { UbicacionGPSComponent } from './components/ubicacion-gps/ubicacion-gps';
import { UbigeoComponent } from './components/ubigeo/ubigeo';
import { UsuarioComponent } from './components/usuario/usuario';
import { VehiculoComponent } from './components/vehiculo/vehiculo';
import { NgModule } from '@angular/core';

export const routes: Routes = [
    {path:'',component:Home},
     {path:'almacen',component:AlmacenComponent},
     {path:'chofer',component:ChoferComponent},
     {path:'cliente',component:ClienteComponent},
     {path:'destinatario',component:DestinatarioComponent},
     {path:'detalle-servicio',component:DetalleServicioComponent},
     {path:'estado',component:EstadoComponent},
     {path:'persona',component:PersonaComponent},
     {path:'servicio-vehiculo',component:ServicioVehiculoComponent},
     {path:'servicio',component:ServicioComponent},
     {path:'ubicacion-gps',component:UbicacionGPSComponent},
     {path:'ubigeo',component:UbigeoComponent},
     {path:'usuario',component:UsuarioComponent},
     {path:'vehiculo',component:VehiculoComponent},
      {path:'**',redirectTo:''}
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
}) 
    export class AppRoutingModule { }
