import { FacadeService } from './facade';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { ValidatorService } from './tools/validator';
import { ErrorsService } from './tools/errors';
import { isPlatformBrowser } from '@angular/common';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AlumnosService {



  constructor(
    private http: HttpClient,
    private validatorService: ValidatorService,
    private errorsService: ErrorsService,
    private facadeService: FacadeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  // http options
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  }

  esquemaAlumno() {
    return {
      'rol': '',
      'matricula': '',
      'first_name': '',
      'last_name': '',
      'email': '',
      'password': '',
      'confirmar_password': '',
      'fecha_nacimiento': '',
      'curp': '',
      'rfc': '',
      'edad': '',
      'telefono': '',
      'ocupacion': ''
    }
  }

  validarAlumno(data: any, editar: boolean) {
    let error: any = {};

    if (!this.validatorService.required(data["matricula"])) {
      error["matricula"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["first_name"])) {
      error["first_name"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["last_name"])) {
      error["last_name"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["email"])) {
      error["email"] = this.errorsService.required;
    } else if (!this.validatorService.email(data["email"])) {
      error["email"] = this.errorsService.email;
    }

    if (!editar) {
      if (!this.validatorService.required(data["password"])) {
        error["password"] = this.errorsService.required;
      } else if (!this.validatorService.min(data["password"], 8)) {
        error["password"] = this.errorsService.min(8);
      } else if (!this.validatorService.max(data["password"], 40)) {
        error["password"] = this.errorsService.max(40);
      }

      if (!this.validatorService.required(data["confirmar_password"])) {
        error["confirmar_password"] = this.errorsService.required;
      } else if (data["password"] != data["confirmar_password"]) {
        error["confirmar_password"] = "Las contraseñas no coinciden";
      }
    }

    if (!this.validatorService.required(data["fecha_nacimiento"])) {
      error["fecha_nacimiento"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["curp"])) {
      error["curp"] = this.errorsService.required;
    } else if (!this.validatorService.min(data["curp"], 18)) {
      error["curp"] = this.errorsService.min(18);
    } else if (!this.validatorService.max(data["curp"], 18)) {
      error["curp"] = this.errorsService.max(18);
    }

    if (!this.validatorService.required(data["rfc"])) {
      error["rfc"] = this.errorsService.required;
    } else if (!this.validatorService.min(data["rfc"], 12)) {
      error["rfc"] = this.errorsService.min(12);
    } else if (!this.validatorService.max(data["rfc"], 13)) {
      error["rfc"] = this.errorsService.max(13);
    }

    if (!this.validatorService.required(data["edad"])) {
      error["edad"] = this.errorsService.required;
    } else if (!this.validatorService.numeric(data["edad"])) {
      error["edad"] = this.errorsService.numeric;
    } else if (data["edad"] < 18) {
      error["edad"] = "La edad debe ser mayor o igual a 18";
    }

    if (!this.validatorService.required(data["telefono"])) {
      error["telefono"] = this.errorsService.required;
    } else if (!this.validatorService.max(data["telefono"], 10)) {
      error["telefono"] = this.errorsService.max(10);
    }

    if (!this.validatorService.required(data["ocupacion"])) {
      error["ocupacion"] = this.errorsService.required;
    }

    return error;
  }

  // registrar un nuevo alumno
  //Aquí van los servicios HTTP
  //Servicio para registrar un nuevo usuario
  public registrarAlumno(data: any): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.post<any>(`${environment.url_api}/alumnos/`, data, { headers });
  }

  // Petición para obtener la lista de administradores
  public obtenerListaAlumnos(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");

    }
    return this.http.get<any>(`${environment.url_api}/lista-alumnos/`, { headers });
  }

  public obtenerAlumnoPorID(idAlumno: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    //console.log("idAlumno:", idAlumno);
    return this.http.get<any>(`${environment.url_api}/alumnos/?id=${idAlumno}`, { headers });
  }




  // obtener todos los alumnos
  getAlumnos(): Observable<any> {
    if (isPlatformBrowser(this.platformId)) {
      return this.http.get<any>(`${environment.url_api}/alumnos/`, this.httpOptions);
    } else {
      return of([]);
    }
  }

  // obtener un alumno por id
  getAlumno(id: number): Observable<any> {
    console.log("Intentamos obtener un alumno por id");
    if (isPlatformBrowser(this.platformId)) {
      return this.http.get<any>(`${environment.url_api}/alumnos/?id=${id}`, this.httpOptions);
    } else {
      return of(null);
    }
  }

  // actualizar un alumno
  public actualizarAlumno(data: any): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;

    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }

    // Hacemos la petición PUT enviando los datos en el body
    return this.http.put<any>(`${environment.url_api}/alumnos/`, data, { headers });
  }

  //Eliminar alumno
  public eliminarAlumno(idAlumno: number): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.delete<any>(`${environment.url_api}/alumnos/?id=${idAlumno}`, { headers });
  }
}
