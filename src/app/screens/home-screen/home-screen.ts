import { Component, OnInit } from '@angular/core';
import { FacadeService } from '../../services/facade';
import { Router } from '@angular/router';
import { AdminScreen } from "../admin-screen/admin-screen";
import { AlumnosScreen } from "../alumnos-screen/alumnos-screen";
import { MaestrosScreen } from "../maestros-screen/maestros-screen";


@Component({
  selector: 'app-home-screen',
  imports: [AdminScreen, AlumnosScreen, MaestrosScreen],
  templateUrl: './home-screen.html',
  styleUrl: './home-screen.scss'
})
export class HomeScreen implements OnInit {

  public rol:string = "";

  constructor(
    private facadeService: FacadeService,
    private router: Router
  ){}

  ngOnInit(): void {
    this.rol = this.facadeService.getUserGroup();
    console.log("Rol: ", this.rol);
  }

}
