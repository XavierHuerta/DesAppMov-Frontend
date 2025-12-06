import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

import { FacadeService } from '../../services/facade';
import { AdministradoresService } from '../../services/administradores';
import { Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EliminarUserModalComponent } from '../../modals/advertencia-modal/advertencia-modal';

@Component({
  selector: 'app-admin-screen',
  imports: [MatDialogModule],
  templateUrl: './admin-screen.html',
  styleUrl: './admin-screen.scss',
  standalone: true
})
export class AdminScreen implements OnInit {

  // Variables y métodos del componente
  public name_user: string = "";
  public lista_admins: any[] = [];

  constructor(
    public facadeService: FacadeService,
    private administradoresService: AdministradoresService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    // Lógica de inicialización aquí
    this.name_user = this.facadeService.getUserCompleteName();

    // Obtenemos los administradores
    this.obtenerAdmins();
  }

  //Obtener lista de usuarios
  public obtenerAdmins() {
    this.administradoresService.obtenerListaAdmins().subscribe(
      (response) => {
        this.lista_admins = response;
        console.log("Lista users: ", this.lista_admins);
      }, (error) => {
        if (isPlatformBrowser(this.platformId)) {
          alert("No se pudo obtener la lista de administradores");
        }
      }
    );
  }

  public goEditar(idUser: number) {
    this.router.navigate(["registro-usuarios/administrador/" + idUser]);
  }

  public delete(idUser: number) {
    const dialogRef = this.dialog.open(EliminarUserModalComponent, {
      data: { id: idUser, rol: 'administrador' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result && result.isDelete) {
        alert("Administrador eliminado correctamente");
        this.obtenerAdmins();
      }
    });
  }


}
