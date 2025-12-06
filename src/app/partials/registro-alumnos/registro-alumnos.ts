import { Component, Input, OnInit } from '@angular/core';
import { MatFormFieldModule } from "@angular/material/form-field";
import { Location } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FacadeService } from '../../services/facade';
import { ActivatedRoute, Router } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { AlumnosService } from '../../services/alumnos';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditarUserModalComponent } from '../../modals/editar-user-modal/editar-user-modal';

@Component({
  selector: 'app-registro-alumnos',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './registro-alumnos.html',
  styleUrl: './registro-alumnos.scss'
})
export class RegistroAlumnos implements OnInit {
  @Input() rol: string = "";
  @Input() datos_user: any = {};

  alumno: any = {};
  errors: any = {};
  editar: boolean = false;
  token: string = "";
  idUser: number = 0;

  //Para contraseñas
  hide_1: boolean = false;
  hide_2: boolean = false;
  inputType_1: string = "password";
  inputType_2: string = "password";

  constructor(
    private Location: Location,
    public activatedRoute: ActivatedRoute,
    private FacadeService: FacadeService,
    private router: Router,
    private alumnosService: AlumnosService,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.alumno = this.alumnosService.esquemaAlumno();
    this.alumno.rol = 'alumno';

    //Obtengo el id del usuario
    this.activatedRoute.params.subscribe(params => {
      this.idUser = params['id'];
      console.log("Id user: ", this.idUser);
      if (this.idUser > 0) {
        this.editar = true;
        this.getAlumno();
      }
    });

  }

  getAlumno() {
    this.alumnosService.getAlumno(this.idUser).subscribe(
      (response) => {
        console.log("Datos del alumno: ", response);
        this.alumno = response;
        if (this.alumno.user) {
          this.alumno.first_name = this.alumno.user.first_name;
          this.alumno.last_name = this.alumno.user.last_name;
          this.alumno.email = this.alumno.user.email;
        }
      },
      (error) => {
        alert("No se pudieron obtener los datos del alumno");
      }
    );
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
    // Validar
    this.errors = this.alumnosService.validarAlumno(this.alumno, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return;
    }

    // Confirmar con modal antes de enviar
    const dialogRef = this.dialog.open(EditarUserModalComponent, {
      data: { rol: 'alumno' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.isConfirmed) {
        // Validación exitosa y confirmada
        this.alumnosService.actualizarAlumno(this.alumno).subscribe({
          next: (response) => {
            alert("Usuario actualizado correctamente.");
            console.log("Usuario actualizado: ", response);
            this.router.navigate(['/alumnos']); // Fixed route to /alumnos
          },
          error: (error) => {
            alert("No se pudo actualizar el usuario. Revisa la consola para más detalles.");
            console.error("Error en la actualización: ", error);
          }
        });
      }
    });
  }

  registrar() {
    // Validar
    this.errors = this.alumnosService.validarAlumno(this.alumno, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return;
    }
    // Si la validación es exitosa, llamamos al servicio
    this.alumnosService.registrarAlumno(this.alumno).subscribe({
      next: (response) => {
        alert("Usuario registrado correctamente.");
        console.log("Usuario registrado: ", response);
        this.router.navigate(['/login']);
      },
      error: (error) => {
        alert("No se pudo registrar el usuario. Revisa la consola para más detalles.");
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
