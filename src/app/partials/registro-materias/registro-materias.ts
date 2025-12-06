import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { MateriasService } from '../../services/materias';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { NgxMaskDirective } from 'ngx-mask';
import { MaestrosService } from '../../services/maestros';
import { FacadeService } from '../../services/facade';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EditarUserModalComponent } from '../../modals/editar-user-modal/editar-user-modal';

@Component({
  selector: 'app-registro-materias',
  standalone: true,
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSelectModule,
    MatCheckboxModule,
    NgxMaterialTimepickerModule,
    NgxMaskDirective,
    CommonModule
  ],
  templateUrl: './registro-materias.html',
  styleUrl: './registro-materias.scss',
})


export class RegistroMaterias implements OnInit {

  materia: any = {};
  errors: any = {};
  editar: boolean = false;
  token: string = "";
  idUser: number = 0;
  maestros: any = [];
  programas: any = [
    'Ingenieria en Ciencias de la Computación',
    'Licenciatura en Ciencias de la Computacion',
    'Ingenieria en Tecnologias de la Informacion y la Comunicacion',
  ];

  constructor(
    private Location: Location,
    public activatedRoute: ActivatedRoute,
    private router: Router,
    private materiasService: MateriasService,
    private maestrosService: MaestrosService,
    public dialog: MatDialog,
    private facadeService: FacadeService
  ) { }


  ngOnInit(): void {
    // Validar que solo el administrador pueda acceder
    const rol = this.facadeService.getUserGroup();
    if (rol !== 'administrador') {
      alert("Acceso denegado. Solo los administradores pueden registrar materias.");
      this.router.navigate(['home']);
      return;
    }

    this.materia = this.materiasService.esquemaMateria();
    this.maestrosService.obtenerListaMaestros().subscribe(
      (response: any) => {
        this.maestros = response;
      },
      (error: any) => {
        alert("No se pudieron obtener los maestros");
      }
    );

    //Obtengo el id del usuario
    this.activatedRoute.params.subscribe(params => {
      this.idUser = params['id'];
      console.log("Id user: ", this.idUser);
      if (this.idUser > 0) {
        this.editar = true;
        this.getMateria();
      }
    });
  }

  getMateria() {
    this.materiasService.getMateria(this.idUser).subscribe(
      (response) => {
        this.materia = response;

        // Verificamos la estructura de 'dias'
        if (this.materia.dias) {
          let diasArray = [];

          if (typeof this.materia.dias === 'string') {
            try {
              diasArray = JSON.parse(this.materia.dias);
            } catch (e) {
              console.error("Error parsing dias:", e);
              diasArray = [];
            }
          } else {
            // Si ya es un array o objeto
            diasArray = this.materia.dias;
          }

          // Reseteamos el objeto de dias
          this.materia.dias = {};

          if (Array.isArray(diasArray)) {
            diasArray.forEach((item: any) => {
              if (item.dia) { // Backend retorna { dia: 'lunes' }
                this.materia.dias[item.dia] = true;
              }
            });
          }
        }

        // Convertimos las horas del formato 24h al formato 12h para el picker
        if (this.materia.hora_inicio) {
          this.materia.hora_inicio = this.formatTime24to12(this.materia.hora_inicio);
        }
        if (this.materia.hora_fin) {
          this.materia.hora_fin = this.formatTime24to12(this.materia.hora_fin);
        }

      },
      (error) => {
        alert("No se pudieron obtener los datos de la materia");
      }
    );
  }

  regresar() {
    this.Location.back();
  }


  actualizar() {
    this.errors = this.materiasService.validaMateria(this.materia, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return;
    }

    // Confirmar con modal antes de enviar
    const dialogRef = this.dialog.open(EditarUserModalComponent, {
      data: { rol: 'materia' }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result && result.isConfirmed) {

        // Preparamos el payload
        const payload = { ...this.materia };
        // Convertimos las horas del formato 12h al formato 24h
        payload.hora_inicio = this.formatTime(payload.hora_inicio);
        payload.hora_fin = this.formatTime(payload.hora_fin);
        // Convertimos el objeto de dias -> JSON string
        const diasArray = this.materiasService.mapearDias(this.materia.dias);
        payload.dias = JSON.stringify(diasArray);
        // Eliminamos campos temporales o no utilizados si es necesario
        delete payload.dias_json;

        this.materiasService.actualizarMateria(this.materia.id, payload).subscribe({
          next: (response) => {
            alert("Materia actualizada correctamente");
            console.log("Materia actualizada: ", response);
            this.router.navigate(['/materias']);
          },
          error: (error) => {
            alert("No se pudo actualizar la materia");
            console.error(error);
          }
        });
      }
    });
  }


  registrar() {
    this.errors = this.materiasService.validaMateria(this.materia, this.editar);
    if (Object.keys(this.errors).length > 0) {
      return;
    }

    // Preparamos el payload
    const payload = { ...this.materia };
    // Convertimos las horas del formato 12h al formato 24h
    payload.hora_inicio = this.formatTime(payload.hora_inicio);
    payload.hora_fin = this.formatTime(payload.hora_fin);
    // Convertimos el objeto de dias -> JSON string
    const diasArray = this.materiasService.mapearDias(this.materia.dias);
    payload.dias = JSON.stringify(diasArray); // Assign to 'dias' field as string
    delete payload.dias_json;

    this.materiasService.registrarMateria(payload).subscribe({
      next: (response) => {
        alert("Materia registrada correctamente");
        console.log("Materia registrada: ", response);
        this.router.navigate(['/materias']);
      },
      error: (error) => {
        alert("No se pudo registrar la materia");
        console.error(error);
      }
    });
  }

  // Helper para convertir "03:00 PM" -> "15:00:00"
  formatTime(timeString: string): string {
    if (!timeString) return '';
    // Si ya está en formato 24h (por ejemplo, desde edición en backend), simplemente devuélvete o valida
    if (!timeString.includes('AM') && !timeString.includes('PM')) {
      // Suponemos que ya es HH:mm:ss o HH:mm
      return timeString;
    }

    const [time, period] = timeString.split(' ');
    let [hours, minutes] = time.split(':').map(Number);
    if (period === 'PM' && hours !== 12) hours += 12;
    if (period === 'AM' && hours === 12) hours = 0;

    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`;
  }

  // Helper para convertir 24h -> 12h (para modo de edición)
  formatTime24to12(timeString: string): string {
    if (!timeString) return '';
    try {
      const [hoursStr, minutesStr] = timeString.split(':');
      let hours = parseInt(hoursStr, 10);
      const minutes = minutesStr;
      const ampm = hours >= 12 ? 'PM' : 'AM';

      hours = hours % 12;
      hours = hours ? hours : 12; // la hora '0' debe ser '12'

      return `${hours}:${minutes} ${ampm}`;
    } catch (e) {
      return timeString; // si hay un error, devolvemos el valor original
    }
  }

  soloNumeros(event: any) {
    const charCode = (event.which) ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      return false;
    }
    return true;
  }

  soloLetrasYEspacios(event: any) {
    const charCode = (event.which) ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 122) && (charCode != 32)) {
      return false;
    }
    return true;
  }

}
