import { Component, ViewChild, Inject, PLATFORM_ID } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { FacadeService } from '../../services/facade';
import { MateriasService } from '../../services/materias';
import { Router } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { EliminarUserModalComponent } from '../../modals/advertencia-modal/advertencia-modal';

@Component({
  selector: 'app-materias-screen',
  standalone: true,
  imports: [
    MatTableModule,
    MatPaginatorModule,
    CommonModule,
    MatSortModule,
    MatInputModule,
    MatFormFieldModule,
  ],
  templateUrl: './materias-screen.html',
  styleUrl: './materias-screen.scss',
})
export class MateriasScreen {

  public name_user: string = "";
  public rol: string = "";
  public token: string = "";
  public lista_materias: any[] = [];

  paginator!: MatPaginator;
  sort!: MatSort;

  //Para la tabla
  displayedColumns: string[] = ['nrc', 'nombre', 'seccion', 'hora_inicio', 'hora_fin', 'salon', 'profesor', 'creditos', 'editar', 'eliminar'];
  dataSource = new MatTableDataSource<DatosMateria>([]);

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


  constructor(
    public facadeService: FacadeService,
    public materiasService: MateriasService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object,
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
    this.obtenerMaterias();

    // Validar rol para mostrar columnas de editar y eliminar
    if (this.rol !== 'administrador') {
      this.displayedColumns = this.displayedColumns.filter(col => col !== 'editar' && col !== 'eliminar');
    }
  }

  // Consumimos el servicio para obtener los maestros
  //Obtener maestros
  public obtenerMaterias() {
    this.materiasService.obtenerListaMaterias().subscribe(
      (response) => {
        this.lista_materias = response;
        console.log("Lista materias: ", this.lista_materias);
        if (this.lista_materias.length > 0) {
          //console.log("Materias: ", this.lista_materias);
          this.dataSource.data = this.lista_materias;
        }
      }, (error) => {
        console.error("Error al obtener la lista de materias: ", error);
        if (isPlatformBrowser(this.platformId)) {
          alert("No se pudo obtener la lista de materias");
        }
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

  public goEditar(idMateria: number) {
    this.router.navigate(["registro-materias/" + idMateria]);
  }

  public delete(idMateria: number) {
    const dialogRef = this.dialog.open(EliminarUserModalComponent, {
      data: { id: idMateria, rol: 'materia' },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result && result.isDelete) {
        alert("Materia eliminada correctamente");
        this.obtenerMaterias();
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
            // Si ordenan por 'nombre', unimos nombre y seccion
            return (item.nombre + ' ' + item.seccion).toLowerCase();
          case 'hora_inicio':
            // Asegurar que ordene por hora_inicio y no por string
            return new Date(item.hora_inicio);
          case 'hora_fin':
            // Asegurar que ordene por hora_fin y no por string
            return new Date(item.hora_fin);
          default:
            // Para el resto usar el comportamiento normal
            return item[property];
        }
      };
    }
  }

}


export interface DatosMateria {
  id: number,
  nrc: number;
  nombre: string;
  seccion: string;
  hora_inicio: string,
  hora_fin: string,
  salon: string,
  profesor: string,
  creditos: number,
}

