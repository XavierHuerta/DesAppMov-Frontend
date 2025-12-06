import { Injectable, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ValidatorService } from './tools/validator';
import { ErrorsService } from './tools/errors';
import { FacadeService } from './facade';
import { Inject, PLATFORM_ID } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})


export class MateriasService {
  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorsService: ErrorsService,
    private facadeService: FacadeService,
    //@Inject(PLATFORM_ID) private platformId: Object
  ) { }

  // http options
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  }

  esquemaMateria() {
    return {
      'nrc': '',
      'nombre': '',
      'seccion': '',
      'dias_json': [],
      'dias': {},
      'hora_inicio': '',
      'hora_fin': '',
      'salon': '',
      'programa_educativo': '',
      'profesor': '',
      'creditos': '',
    }
  }

  validaMateria(data: any, editar: boolean) {
    let error: any = {};

    if (!this.validatorService.required(data["nrc"])) {
      error["nrc"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["nombre"])) {
      error["nombre"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["seccion"])) {
      error["seccion"] = this.errorsService.required;
    }

    // Validar dias
    if (data["dias"] && Object.keys(data["dias"]).length > 0) {
      // Check if at least one day is true
      const hasSelected = Object.values(data["dias"]).some(val => val === true);
      if (!hasSelected) {
        error["dias"] = "Debes seleccionar al menos un día";
      }
    } else {
      error["dias"] = "Debes seleccionar al menos un día";
    }

    if (!this.validatorService.required(data["hora_inicio"])) {
      error["hora_inicio"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["hora_fin"])) {
      error["hora_fin"] = this.errorsService.required;
    }

    // Validacion de horas (Inicio < Fin)
    if (data["hora_inicio"] && data["hora_fin"]) {
      // Formato esperado de ngx-material-timepicker: "10:00 PM" o "10:00 AM"
      const convertToMinutes = (timeString: string) => {
        const [time, period] = timeString.split(' ');
        let [hours, minutes] = time.split(':').map(Number);
        if (period === 'PM' && hours !== 12) hours += 12;
        if (period === 'AM' && hours === 12) hours = 0;
        return hours * 60 + minutes;
      };

      const startMinutes = convertToMinutes(data["hora_inicio"]);
      const endMinutes = convertToMinutes(data["hora_fin"]);

      if (startMinutes >= endMinutes) {
        error["hora_inicio"] = "La hora de inicio debe ser menor a la hora fin";
        error["hora_fin"] = "La hora de fin debe ser mayor a la hora de inicio";
      }
    }

    if (!this.validatorService.required(data["salon"])) {
      error["salon"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["programa_educativo"])) {
      error["programa_educativo"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["profesor"])) {
      error["profesor"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["creditos"])) {
      error["creditos"] = this.errorsService.required;
    }

    return error;
  }

  public mapearDias(dias: any): any[] {
    const diasMapeados: any[] = [];
    for (const key in dias) {
      if (dias.hasOwnProperty(key) && dias[key]) {
        diasMapeados.push({ dia: key });
      }
    }
    return diasMapeados;
  }

  // Servicios HTTP
  public registrarMateria(data: any): Observable<any> {
    // verificamos token
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    // creamos copia
    const cleanData = { ...data };
    // enviamos peticion
    return this.http.post<any>(`${environment.url_api}/materias/`, data, { headers });
  }

  public obtenerListaMaterias(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.get<any>(`${environment.url_api}/lista-materias/`, { headers });
  }

  public obtenerMateriaPorID(idMateria: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.get<any>(`${environment.url_api}/materias/?id=${idMateria}`, { headers });
  }

  // obtener datos de una materia
  public getMateria(idMateria: Number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.get<any>(`${environment.url_api}/materias/?id=${idMateria}`, { headers });
  }

  // actualizar una materia
  public actualizarMateria(idMateria: Number, data: any): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }

    // creamos copia
    const cleanData = { ...data };

    return this.http.put<any>(`${environment.url_api}/materias/?id=${idMateria}`, cleanData, { headers });
  }

  // eliminar una materia
  public eliminarMateria(idMateria: Number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.delete<any>(`${environment.url_api}/materias/?id=${idMateria}`, { headers });
  }
}
