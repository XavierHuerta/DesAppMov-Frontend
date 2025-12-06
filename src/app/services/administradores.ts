import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ValidatorService } from './tools/validator';
import { ErrorsService } from './tools/errors';
import { FacadeService } from './facade';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

const httpOptions = {
  headers: new HttpHeaders({ 'Content-Type': 'application/json' })
};

@Injectable({
  providedIn: 'root'
})
export class AdministradoresService {

  constructor(
    private http: HttpClient,
    private ValidatorService: ValidatorService,
    private ErrorsService: ErrorsService,
    private facadeService: FacadeService,
    //@Inject(PLATFORM_ID) private platformId: Object
  ) { }

  public esquemaAdmin() {
    return {
      'rol': '',
      'clave_admin': '',
      'first_name': '',
      'last_name': '',
      'email': '',
      'password': '',
      'confirmar_password': '',
      'telefono': '',
      'rfc': '',
      'edad': '',
      'ocupacion': ''
    }
  }

  //Validacion para el formulario
  public validarAdmin(data: any, editar: boolean){
    console.log("validando admin...", data);
    let error: any = {};

    //Validaciones
    if(!this.ValidatorService.required(data["clave_admin"])){
      error["clave_admin"] = this.ErrorsService.required;
    }
    if(!this.ValidatorService.required(data["first_name"])){
      error["first_name"] = this.ErrorsService.required;
    }
    if(!this.ValidatorService.required(data["last_name"])){
      error["last_name"] = this.ErrorsService.required;
    }

    if(!this.ValidatorService.required(data["email"])){
      error["email"] = this.ErrorsService.required;
    }else if(!this.ValidatorService.email(data["email"])){
      error["email"] = this.ErrorsService.email;
    }else if(!this.ValidatorService.max(data["email"], 40)){
      error["email"] = this.ErrorsService.max(40);
    }

    if(!editar){
      if(!this.ValidatorService.required(data["password"])){
        error["password"] = this.ErrorsService.required;
      }else if(!this.ValidatorService.max(data["password"], 40)){
        error["password"] = this.ErrorsService.max(40);
      }else if(!this.ValidatorService.min(data["password"], 8)){
        error["password"] = this.ErrorsService.min(8);
      }

      if(!this.ValidatorService.required(data["confirmar_password"])){
        error["confirmar_password"] = this.ErrorsService.required;
      }else if(!this.ValidatorService.max(data["confirmar_password"], 40)){
        error["confirmar_password"] = this.ErrorsService.max(40);
      }else if(!this.ValidatorService.min(data["confirmar_password"], 8)){
        error["confirmar_password"] = this.ErrorsService.min(8);
      }

      if(!this.ValidatorService.required(data["telefono"])){
        error["telefono"] = this.ErrorsService.required;
      }else if(!this.ValidatorService.max(data["telefono"], 10)){
        error["telefono"] = this.ErrorsService.max(10);
      }

      if(!this.ValidatorService.required(data["rfc"])){
        error["rfc"] = this.ErrorsService.required;
      }else if(!this.ValidatorService.max(data["rfc"], 13)){
        error["rfc"] = this.ErrorsService.max(13);
        alert("La longitud de caracteres del RFC es mayor a 13");
      }else if(!this.ValidatorService.min(data["rfc"], 12)){
        error["rfc"] = this.ErrorsService.min(13);
        alert("La longitud de caracteres del RFC es menor a 12");
      }

      if(!this.ValidatorService.required(data["edad"])){
        error["edad"] = this.ErrorsService.required;
      }else if(!this.ValidatorService.max(data["edad"], 2)){
        error["edad"] = this.ErrorsService.max(2);
      }else if(!this.ValidatorService.min(data["edad"], 1)){
        error["edad"] = this.ErrorsService.min(1);
      }else if(!this.ValidatorService.numeric(data["edad"])){
        error["edad"] = this.ErrorsService.numeric;
        alert("La edad debe ser un número");
      }else if(data["edad"]<18){
        alert("La edad debe ser mayor a 18");
      }

      if (!this.ValidatorService.required(data["ocupacion"])) {
        error["ocupacion"] = this.ErrorsService.required;
      }

      return error;
    }else{
      return error;
    }
  }

  //Aquí van los servicios HTTP
  //Servicio para registrar un nuevo usuario
  public registrarAdmin(data: any): Observable<any> {
    // Verificamos si existe el token de sesión
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    }
    return this.http.post<any>(`${environment.url_api}/admin/`, data, { headers });
  }

  // Petición para obtener la lista de administradores
  public obtenerListaAdmins(): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");

    }
    return this.http.get<any>(`${environment.url_api}/lista-admins/`, { headers });
  }

  public obtenerAdminPorID(idAdmin: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    //console.log(`${environment.url_api}/admin/?id=${idAdmin}`);
    return this.http.get<any>(`${environment.url_api}/admin/?id=${idAdmin}`, { headers });
  }

  // Petición para actualizar un administrador
  public actualizarAdmin(data: any): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.put<any>(`${environment.url_api}/admin/`, data, { headers });
  }

  // Petición para eliminar un administrador
  public eliminarAdmin(idAdmin: number): Observable<any> {
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.delete<any>(`${environment.url_api}/admin/?id=${idAdmin}`, { headers });
  }

  // Servicio para obtener el total de usuarios registrados por rol
  public getTotalUsuarios(): Observable<any>{
    const token = this.facadeService.getSessionToken();
    let headers: HttpHeaders;
    if (token) {
      headers = new HttpHeaders({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + token });
    } else {
      headers = new HttpHeaders({ 'Content-Type': 'application/json' });
      console.log("No se encontró el token del usuario");
    }
    return this.http.get<any>(`${environment.url_api}/total-usuarios/`, { headers });
  }
}
