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
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MaestrosService } from '../../services/maestros';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditarUserModalComponent } from '../../modals/editar-user-modal/editar-user-modal';

@Component({
  selector: 'app-registro-maestros',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatCheckboxModule
  ],
  templateUrl: './registro-maestros.html',
  styleUrl: './registro-maestros.scss'
})


export class RegistroMaestros implements OnInit {
  @Input() rol: string = "";
  @Input() datos_user: any = {};

  maestro: any = {};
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
    //private FacadeService: FacadeService,
    private router: Router,
    private maestrosService: MaestrosService,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.maestro = this.maestrosService.esquemaMaestro();
    this.maestro.rol = 'maestro';

    //Obtengo el id del usuario
    this.activatedRoute.params.subscribe(params => {
      this.idUser = params['id'];
      console.log("Id user: ", this.idUser);
      if (this.idUser > 0) {
        this.editar = true;
        this.getMaestro();
      }
    });
  }

  // getMaestro(){
  //   this.maestrosService.getMaestro(this.idUser).subscribe(
  //     (response)=>{
  //       console.log("Datos del maestro: ", response);
  //       this.maestro = response;
  //     },
  //     (error)=>{
  //       alert("No se pudieron obtener los datos del maestro");
  //     }
  //   );
  // }

  // getMaestro(){
  //   this.maestrosService.getMaestro(this.idUser).subscribe(
  //     (response)=>{
  //       this.maestro = response;

  //       // CORRECCIÓN:
  //       // 1. Si viene materias_json como string, lo convertimos a objeto JSON
  //       // 2. Lo asignamos a 'this.maestro.materias' para que el HTML lo encuentre
  //       if (this.maestro.materias_json) {
  //          // A veces el backend ya lo devuelve parseado, a veces como string. Validamos:
  //          if (typeof this.maestro.materias_json === 'string') {
  //              this.maestro.materias = JSON.parse(this.maestro.materias_json);
  //          } else {
  //              this.maestro.materias = this.maestro.materias_json;
  //          }
  //       } else {
  //          this.maestro.materias = {}; // Inicializar vacío si es nulo
  //       }
  //     },
  //     (error)=>{
  //       alert("No se pudieron obtener los datos del maestro");
  //     }
  //   );
  // }

  getMaestro() {
    this.maestrosService.getMaestro(this.idUser).subscribe(
      (response) => {
        this.maestro = response;

        // 1. Recuperar datos del usuario (Nombre, Apellido, Email)
        if (this.maestro.user) {
          this.maestro.first_name = this.maestro.user.first_name;
          this.maestro.last_name = this.maestro.user.last_name;
          this.maestro.email = this.maestro.user.email;
        }

        // 2. TRANSFORMACIÓN MAGICA PARA LOS CHECKBOXES
        // Inicializamos el objeto vacío para que el HTML no falle
        this.maestro.materias = {};

        if (this.maestro.materias_json) {
          let materiasArray = [];

          // A. Parsear el JSON si viene como texto
          if (typeof this.maestro.materias_json === 'string') {
            try {
              materiasArray = JSON.parse(this.maestro.materias_json);
            } catch (e) {
              materiasArray = [];
            }
          } else {
            materiasArray = this.maestro.materias_json;
          }

          // B. Convertir el Array [{"nombre": "web"}] a Objeto {"web": true}
          // Si materiasArray es válido, recorremos y marcamos como true
          if (Array.isArray(materiasArray)) {
            materiasArray.forEach((item: any) => {
              // item.nombre tiene la clave (ej. "aplicaciones_web")
              if (item.nombre) {
                this.maestro.materias[item.nombre] = true;
              }
            });
          }
        }
      },
      (error) => {
        alert("No se pudieron obtener los datos del maestro");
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
    console.log(this.maestro);
    console.log(this.editar);
    this.errors = this.maestrosService.validarMaestro(this.maestro, this.editar);
    console.log(this.errors);
    if (Object.keys(this.errors).length > 0) {
      return;
    }

    // Confirmar con modal antes de enviar
    const dialogRef = this.dialog.open(EditarUserModalComponent, {
      data: { rol: 'maestro' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.isConfirmed) {

        this.maestro.materias_json = this.maestrosService.mapearMaterias(this.maestro.materias);
        this.maestrosService.actualizarMaestro(this.maestro).subscribe({
          next: (response) => {
            alert("Maestro actualizado correctamente");
            console.log("Maestro actualizado: ", response);
            this.router.navigate(['maestros']);
          },
          error: (error) => {
            alert("No se pudo actualizar al maestro. Revisa la consola para más detalles.");
            console.error("Error en la actualización: ", error);
          }
        });

      }
    });
  }

  registrar() {
    this.errors = this.maestrosService.validarMaestro(this.maestro, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return;
    }

    this.maestro.materias_json = this.maestrosService.mapearMaterias(this.maestro.materias);
    this.maestrosService.registrarMaestro(this.maestro).subscribe({
      next: (response) => {
        alert("Maestro registrado correctamente");
        console.log("Maestro registrado: ", response);
        this.router.navigate(['/login']);
      },
      error: (error) => {
        alert("No se pudo registrar al maestro. Revisa la consola para más detalles.");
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
