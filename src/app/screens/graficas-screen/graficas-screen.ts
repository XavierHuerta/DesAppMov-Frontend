import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AdministradoresService } from '../../services/administradores';
import DatalabelsPlugin from 'chartjs-plugin-datalabels';

import { BaseChartDirective } from 'ng2-charts';

@Component({
  selector: 'app-graficas-screen',
  imports: [BaseChartDirective],
  templateUrl: './graficas-screen.html',
  styleUrl: './graficas-screen.scss'
})
export class GraficasScreen implements OnInit {

  //Agregar chartjs-plugin-datalabels
  //Variables
  public isBrowser: boolean = false;

  public total_user: any = {};

  //Histograma
  lineChartData = {
    labels: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    datasets: [
      {
        data: [89, 34, 43, 54, 28, 74, 93],
        label: 'Registro de materias',
        backgroundColor: '#F88406'
      }
    ]
  }
  lineChartOption = {
    responsive: false
  }
  lineChartPlugins = [DatalabelsPlugin];

  //Barras
  barChartData = {
    labels: ["Congreso", "FePro", "Presentación Doctoral", "Feria Matemáticas", "T-System"],
    datasets: [
      {
        data: [34, 43, 54, 28, 74],
        label: 'Eventos Académicos',
        backgroundColor: [
          '#F88406',
          '#FCFF44',
          '#82D3FB',
          '#FB82F5',
          '#2AD84A'
        ]
      }
    ]
  }
  barChartOption = {
    responsive: false
  }
  barChartPlugins = [DatalabelsPlugin];

  //Circular
  pieChartData = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [
      {
        data: [89, 34, 43],
        label: 'Registro de usuarios',
        backgroundColor: [
          '#FCFF44',
          '#F1C8F2',
          '#31E731'
        ]
      }
    ]
  }
  pieChartOption = {
    responsive: false
  }
  pieChartPlugins = [DatalabelsPlugin];

  // Doughnut
  doughnutChartData = {
    labels: ["Administradores", "Maestros", "Alumnos"],
    datasets: [
      {
        data: [89, 34, 43],
        label: 'Registro de usuarios',
        backgroundColor: [
          '#F88406',
          '#FCFF44',
          '#31E7E7'
        ]
      }
    ]
  }
  doughnutChartOption = {
    responsive: false
  }
  doughnutChartPlugins = [DatalabelsPlugin];

  constructor(
    private administradoresServices: AdministradoresService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    if (this.isBrowser) {
      this.obtenerTotalUsers();
    }
  }

  // Función para obtener el total de usuarios registrados
  public obtenerTotalUsers() {
    this.administradoresServices.getTotalUsuarios().subscribe(
      (response) => {
        this.total_user = response;
        console.log("Total usuarios: ", this.total_user);

        // Actualizar datos de la gráfica Lineal
        this.lineChartData = {
          labels: ["Administradores", "Maestros", "Alumnos"],
          datasets: [
            {
              data: [this.total_user.admins, this.total_user.maestros, this.total_user.alumnos],
              label: 'Registro de Usuarios',
              backgroundColor: '#F88406'
            }
          ]
        };

        // Actualizar datos de ña grafica de Barras
        this.barChartData = {
          labels: ["Administradores", "Maestros", "Alumnos"],
          datasets: [
            {
              data: [this.total_user.admins, this.total_user.maestros, this.total_user.alumnos],
              label: 'Total de Usuarios',
              backgroundColor: [
                '#F88406',
                '#FCFF44',
                '#82D3FB',
                '#FB82F5',
                '#2AD84A'
              ]
            }
          ]
        };

        // Actualizar datos de la gráfica de Doughnut
        this.doughnutChartData = {
          labels: ["Administradores", "Maestros", "Alumnos"],
          datasets: [
            {
              data: [this.total_user.admins, this.total_user.maestros, this.total_user.alumnos],
              label: 'Registro de usuarios',
              backgroundColor: [
                '#F88406',
                '#FCFF44',
                '#31E7E7'
              ]
            }
          ]
        };

        // Actualizamos datos de la gráfica Circular
        this.pieChartData = {
          labels: ["Administradores", "Maestros", "Alumnos"],
          datasets: [
            {
              data: [this.total_user.admins, this.total_user.maestros, this.total_user.alumnos],
              label: 'Registro de usuarios',
              backgroundColor: [
                '#FCFF44',
                '#F1C8F2',
                '#31E731'
              ]
            }
          ]
        }
      }, (error) => {
        console.log("Error al obtener total de usuarios ", error);

        alert("No se pudo obtener el total de cada rol de usuarios");
      }
    );
  }

}
