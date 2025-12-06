import { Component, Input, OnInit } from '@angular/core';
import { MatFormFieldModule } from "@angular/material/form-field";
import { Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FacadeService } from '../../services/facade';
import { ActivatedRoute, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { AdministradoresService } from '../../services/administradores';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditarUserModalComponent } from '../../modals/editar-user-modal/editar-user-modal';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registro-admin',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './registro-admin.html',
  styleUrl: './registro-admin.scss'
})
export class RegistroAdmin implements OnInit {
  @Input() rol: string = "";
  @Input() datos_user: any = {};

  admin: any = {};
  errors: any = {};
  editar: boolean = false;
  token: string = "";
  idUser: Number = 0;

  //Para contraseñas
  hide_1: boolean = false;
  hide_2: boolean = false;
  inputType_1: string = "password";
  inputType_2: string = "password";

  constructor(
    private Location: Location,
    public activatedRoute: ActivatedRoute,
    private AdministradoresService: AdministradoresService,
    private FacadeService: FacadeService,
    private router: Router,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    //El primer if valida si existe un parámetro en la URL
    if (this.activatedRoute.snapshot.params['id'] != undefined) {
      this.editar = true;
      this.idUser = this.activatedRoute.snapshot.params['id'];
      console.log("ID User: ", this.idUser);

      this.admin = this.datos_user;
    } else {
      this.admin = this.AdministradoresService.esquemaAdmin();
      this.admin.rol = this.rol;
      this.token = this.FacadeService.getSessionToken();
    }

    console.log("Admin: ", this.admin);
  }

  regresar() {
    this.Location.back();
  }

  // Funciones para Password
  showpassword() {
    if (this.inputType_1 == "password") {
      this.inputType_1 = "text";
      this.hide_1 = true;
    } else {
      this.inputType_1 = "password";
      this.hide_1 = false;
    }
  }

  showPwdConfirmar() {
    if (this.inputType_2 == "password") {
      this.inputType_2 = "text";
      this.hide_2 = true;
    } else {
      this.inputType_2 = "password";
      this.hide_2 = false;
    }
  }

  actualizar() {
    // Validacion de Datos
    this.errors = {};
    this.errors = this.AdministradoresService.validarAdmin(this.admin, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return false;
    }

    // Confirmar con modal antes de enviar
    const dialogRef = this.dialog.open(EditarUserModalComponent, {
      data: { rol: 'administrador' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.isConfirmed) {

        // ejecutamos servicio de actualizacion
        this.AdministradoresService.actualizarAdmin(this.admin).subscribe({
          next: (response: any) => {
            alert("Administrador actualizado correctamente.");
            console.log("Administrador actualizado: ", response);
            this.router.navigate(['administrador']);
          },
          error: (error: any) => {
            alert("No se pudo actualizar administrador");
            console.error("Error en la actualización: ", error);
          }
        });
      }
    });

    return true;
  }

  registrar() {
    this.admin.rol = 'administrador';
    this.errors = {};
    this.errors = this.AdministradoresService.validarAdmin(this.admin, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return;
    }

    this.AdministradoresService.registrarAdmin(this.admin).subscribe({
      next: (response: any) => {
        alert("Administrador registrado correctamente.");
        console.log("Administrador registrado: ", response);
        this.router.navigate(['/login']);
      },
      error: (error: any) => {
        alert("No se pudo registrar el administrador. Revisa la consola para más detalles.");
        console.error("Error en el registro: ", error);
      }
    });
  }

  soloLetras($event: KeyboardEvent) {
    const charCode = $event.key.charCodeAt(0);
    // permitir solo letras (maypusculas y minusculas) y espacio
    if (
      !(charCode >= 65 && charCode <= 90) &&
      !(charCode >= 97 && charCode <= 122) &&
      charCode !== 32) {
      $event.preventDefault();
    }
  }
}
