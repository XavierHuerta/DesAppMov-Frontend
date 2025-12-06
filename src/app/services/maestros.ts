import { FacadeService } from './facade';
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ValidatorService } from './tools/validator';
import { ErrorsService } from './tools/errors';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MaestrosService {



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

  public esquemaMaestro() {
    return {
      'id': null,
      'rol': '',
      'id_trabajador': '',
      'first_name': '',
      'last_name': '',
      'email': '',
      'password': '',
      'confirmar_password': '',
      'fecha_nacimiento': '',
      'telefono': '',
      'rfc': '',
      'cubiculo': '',
      'area_investigacion': '',
      'materias_json': [],
      'materias': {},
      'edad': ''
    }
  }

  validarMaestro(data: any, editar: boolean) {
    let error: any = {};

    if (!this.validatorService.required(data["id_trabajador"])) {
      error["id_trabajador"] = this.errorsService.required;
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

    if (!this.validatorService.required(data["telefono"])) {
      error["telefono"] = this.errorsService.required;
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
    }

    if (!this.validatorService.required(data["cubiculo"])) {
      error["cubiculo"] = this.errorsService.required;
    }

    if (!this.validatorService.required(data["area_investigacion"])) {
      error["area_investigacion"] = this.errorsService.required;
    }

    return error;
  }

  public mapearMaterias(materias: any): any[] {
    const materiasMapeadas: any[] = [];
    for (const key in materias) {
      if (materias.hasOwnProperty(key) && materias[key]) {
        materiasMapeadas.push({ nombre: key });
      }
    }
    return materiasMapeadas;
  }

  //Aquí van los servicios HTTP
  //Servicio para registrar un nuevo usuario
  // En maestros.service.ts

  public registrarMaestro(data: any): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    // Creamos una copia de los datos para no modificar el objeto original del componente
    const cleanData = { ...data };
    // Si fecha_nacimiento es una cadena vacía, conviértela a null
    if (cleanData.fecha_nacimiento === "") {
      cleanData.fecha_nacimiento = null;
    }
    // Enviamos la data limpia (cleanData) en lugar de la original (data)
    return this.http.post<any>(`${environment.url_api}/maestros/`, cleanData, { headers });
  }

  //Servicio para obtener la lista de maestros
  public obtenerListaMaestros(): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.get<any>(`${environment.url_api}/lista-maestros/`, { headers });
  }

  public obtenerMaestroPorID(idMaestro: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    // console.log(`${environment.url_api}/maestros/?id=${idMaestro}`);
    // console.log("intendamos obtener un maestro por id")
    return this.http.get<any>(`${environment.url_api}/maestros/?id=${idMaestro}`, { headers });
  }

  //Servicio para obtener los datos de un maestro
  public getMaestro(id: Number): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.get<any>(`${environment.url_api}/maestros/?id=${id}`, { headers });
  }

  // Servicio para actualizar un maestro
  public actualizarMaestro(data: any): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;

    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }

    // Creamos una copia de los datos para no modificar el objeto original
    const cleanData = { ...data };

    // Si fecha_nacimiento es una cadena vacía, conviértela a null (igual que en el registro)
    if (cleanData.fecha_nacimiento === "") {
      cleanData.fecha_nacimiento = null;
    }

    // Hacemos la petición PUT enviando los datos en el body
    return this.http.put<any>(`${environment.url_api}/maestros/`, cleanData, { headers });
  }


  //Servicio para eliminar un maestro
  public eliminarMaestro(idMaestro: number): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.delete<any>(`${environment.url_api}/maestros/?id=${idMaestro}`, { headers });
  }
}
