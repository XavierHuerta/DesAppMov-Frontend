import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { FacadeService } from '../../services/facade';
import { MaestrosService } from '../../services/maestros';
import { Router } from '@angular/router';
import { DatePipe, CommonModule } from '@angular/common';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EliminarUserModalComponent } from '../../modals/advertencia-modal/advertencia-modal';

@Component({
  selector: 'app-maestros-screen',
  imports: [
    MatTableModule,
    MatPaginatorModule,
    CommonModule,
    DatePipe,
    MatSortModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './maestros-screen.html',
  styleUrl: './maestros-screen.scss',
  standalone: true
})
export class MaestrosScreen implements AfterViewInit {
  public name_user: string = "";
  public rol: string = "";
  public token: string = "";
  public lista_maestros: any[] = [];

  //Para la tabla
  displayedColumns: string[] = ['id_trabajador', 'nombre', 'email', 'fecha_nacimiento', 'telefono', 'rfc', 'cubiculo', 'area_investigacion', 'editar', 'eliminar'];
  dataSource = new MatTableDataSource<DatosUsuario>([]);

  //@ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatPaginator) set matPaginator(mp: MatPaginator) {
    this.paginator = mp;
    this.setDataSourceAttributes();
  }

  //@ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatSort) set matSort(ms: MatSort) {
    this.sort = ms;
    this.setDataSourceAttributes();
  }

  paginator!: MatPaginator;
  sort!: MatSort;

  constructor(
    public facadeService: FacadeService,
    public maestrosService: MaestrosService,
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
    //Obtener maestros
    this.obtenerMaestros();

    // Validar rol para quitar la opcion de editar y eliminar
    if (this.rol !== 'administrador') {
      this.displayedColumns = this.displayedColumns.filter(col => col !== 'editar' && col !== 'eliminar');
    }
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  // Consumimos el servicio para obtener los maestros
  //Obtener maestros
  public obtenerMaestros() {
    this.maestrosService.obtenerListaMaestros().subscribe(
      (response) => {
        this.lista_maestros = response;
        console.log("Lista users: ", this.lista_maestros);
        if (this.lista_maestros.length > 0) {
          //Agregar datos del nombre e email
          this.lista_maestros.forEach(usuario => {
            usuario.first_name = usuario.user.first_name;
            usuario.last_name = usuario.user.last_name;
            usuario.email = usuario.user.email;
          });
          console.log("Maestros: ", this.lista_maestros);

          this.dataSource.data = this.lista_maestros;
        }
      }, (error) => {
        console.error("Error al obtener la lista de maestros: ", error);
        alert("No se pudo obtener la lista de maestros");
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

  public goCrearMaestro() {
    this.router.navigate(['registro-maestros']);
  }

  public goEditar(idUser: number) {
    this.router.navigate(["registro-usuarios/maestros/" + idUser]);
  }

  public delete(idUser: number) {
    const dialogRef = this.dialog.open(EliminarUserModalComponent, {
      data: { id: idUser, rol: 'maestro' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result && result.isDelete) {
        alert("Maestro eliminado correctamente");
        this.obtenerMaestros();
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
  id_trabajador: number;
  first_name: string;
  last_name: string;
  email: string;
  fecha_nacimiento: string,
  telefono: string,
  rfc: string,
  cubiculo: string,
  area_investigacion: number,
  user: {
    first_name: string,
    last_name: string,
    email: string
  }
}
