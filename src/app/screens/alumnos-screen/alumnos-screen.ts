import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FacadeService } from '../../services/facade';
import { Router } from '@angular/router';
import { DatePipe, CommonModule } from '@angular/common';
import { AlumnosService } from '../../services/alumnos';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EliminarUserModalComponent } from '../../modals/advertencia-modal/advertencia-modal';

@Component({
  selector: 'app-alumnos-screen',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    CommonModule,
    DatePipe,
    MatSortModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './alumnos-screen.html',
  styleUrl: './alumnos-screen.scss',
  standalone: true
})
export class AlumnosScreen {
  public name_user: string = "";
  public rol: string = "";
  public token: string = "";
  public lista_alumnos: any[] = [];

  //Para la tabla
  displayedColumns: string[] = ['matricula', 'nombre', 'email', 'fecha_nacimiento', 'telefono', 'rfc', 'editar', 'eliminar'];
  dataSource = new MatTableDataSource<DatosUsuario>([]);

  //@ViewChild(MatPaginator) paginator!: MatPaginator;
  // CORRECCIÓN 1: Usar 'set' para detectar cuando el *ngIf muestra el paginador
  @ViewChild(MatPaginator) set matPaginator(mp: MatPaginator) {
    this.paginator = mp;
    this.setDataSourceAttributes();
  }
  //@ViewChild(MatSort) sort!: MatSort;
  // CORRECCIÓN 1: Lo mismo para el Sort
  @ViewChild(MatSort) set matSort(ms: MatSort) {
    this.sort = ms;
    this.setDataSourceAttributes();
  }

  paginator!: MatPaginator;
  sort!: MatSort;

  constructor(
    public facadeService: FacadeService,
    public alumnosService: AlumnosService,
    private router: Router,
    public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.name_user = this.facadeService.getUserCompleteName();
    this.rol = this.facadeService.getUserGroup();
    //Validar que haya inicio de sesión
    //Obtengo el token del login
    this.token = this.facadeService.getSessionToken();
    console.log("Token: ", this.token);
    if (this.token == "") {
      this.router.navigate(["/"]);
    }
    //Obtener alumnos
    this.obtenerAlumnos();
  }

  // ngAfterViewInit() {
  //   // Se deja vacío intencionalmente. La configuración se moverá a setupTable()
  // }

  // setupTable() {
  //   this.dataSource.paginator = this.paginator;
  //   this.dataSource.sort = this.sort;
  // }

  // Consumimos el servicio para obtener los alumnos
  //Obtener alumnos
  public obtenerAlumnos() {
    this.alumnosService.obtenerListaAlumnos().subscribe(
      (response) => {
        this.lista_alumnos = response;
        console.log("Lista users: ", this.lista_alumnos);
        if (this.lista_alumnos.length > 0) {
          //Agregar datos del nombre e email
          this.lista_alumnos.forEach(usuario => {
            usuario.first_name = usuario.user.first_name;
            usuario.last_name = usuario.user.last_name;
            usuario.email = usuario.user.email;
          });
          console.log("Alumnos: ", this.lista_alumnos);

          this.dataSource.data = this.lista_alumnos;
          //this.setupTable(); // Llamamos a la configuración después de recibir los datos
        }
      }, (error) => {
        console.error("Error al obtener la lista de alumnos: ", error);
        alert("No se pudo obtener la lista de alumnos");
      }
    );
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  public goCrearAlumno() {
    this.router.navigate(['registro-usuarios/alumno/']);
  }

  public goEditar(idUser: number) {
    this.router.navigate(["registro-usuarios/alumno/" + idUser]);
  }

  public delete(idUser: number) {
    const dialogRef = this.dialog.open(EliminarUserModalComponent, {
      data: { id: idUser, rol: 'alumno' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result && result.isDelete) {
        alert("Alumno eliminado correctamente");
        this.obtenerAlumnos();
      }
    });
  }


  setDataSourceAttributes() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    // CORRECCIÓN 2: Enseñar a la tabla cómo ordenar columnas personalizadas
    if (this.dataSource && this.sort) {
      this.dataSource.sortingDataAccessor = (item: any, property) => {
        switch (property) {
          case 'nombre':
            // Si ordenan por 'nombre', unimos first_name y last_name
            return (item.first_name + ' ' + item.last_name).toLowerCase();
          case 'fecha_nacimiento':
            // Asegurar que ordene por fecha y no por string
            return new Date(item.fecha_nacimiento);
          default:
            // Para el resto (email, matricula, etc) usar el comportamiento normal
            return item[property];
        }
      };
    }
  }

}


//Esto va fuera de la llave que cierra la clase
export interface DatosUsuario {
  id: number,
  matricula: number;
  first_name: string;
  last_name: string;
  email: string;
  fecha_nacimiento: string,
  telefono: string,
  rfc: string,
  user: {
    first_name: string,
    last_name: string,
    email: string
  }
}
