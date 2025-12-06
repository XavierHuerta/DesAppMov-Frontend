import { NgModule, Component } from '@angular/core';
import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { LoginScreen } from './screens/login-screen/login-screen';
import { DashboardLayout } from './layouts/dashboard-layout/dashboard-layout';
import { RegistroUsuariosScreen } from './screens/registro-usuarios-screen/registro-usuarios-screen';
// import { RegistroAlumnos } from './partials/registro-alumnos/registro-alumnos';
import { RegistroMaestros } from './partials/registro-maestros/registro-maestros';
import { HomeScreen } from './screens/home-screen/home-screen';
import { AdminScreen } from './screens/admin-screen/admin-screen';
import { AlumnosScreen } from './screens/alumnos-screen/alumnos-screen';
import { MaestrosScreen } from './screens/maestros-screen/maestros-screen';
import { GraficasScreen } from './screens/graficas-screen/graficas-screen';
import { MateriasScreen } from './screens/materias-screen/materias-screen';
import { RegistroMaterias } from './partials/registro-materias/registro-materias';

export const routes: Routes = [
  {
    path: '',
    component: AuthLayout,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login', component: LoginScreen },
      { path: 'registro-usuarios', component: RegistroUsuariosScreen },
      { path: 'registro-usuarios/:rol/:id', component: RegistroUsuariosScreen },
    ]
  },
  {
    path: '',
    component: DashboardLayout,
    children: [
      //{ path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomeScreen },
      { path: 'administrador', component: AdminScreen },
      { path: 'alumnos', component: AlumnosScreen },
      { path: 'maestros', component: MaestrosScreen },
      { path: 'materias', component: MateriasScreen },
      { path: 'registro-materias', component: RegistroMaterias },
      { path: 'registro-materias/:id', component: RegistroMaterias },
      // { path: 'registro-maestros/:id', component: RegistroMaestros },
      // { path: 'registro-maestros', component: RegistroMaestros },
      { path: 'graficas', component: GraficasScreen }
    ]
  },
  //fallback route
  { path: '**', redirectTo: 'login' }
];
