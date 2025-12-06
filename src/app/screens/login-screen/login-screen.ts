import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDividerModule } from "@angular/material/divider";
import { MatIconModule } from "@angular/material/icon";
import { Router } from '@angular/router';
import { FacadeService } from '../../services/facade';



@Component({
  selector: 'app-login-screen',
  standalone: true,
  imports: [MatDividerModule, MatIconModule, FormsModule, CommonModule],
  templateUrl: './login-screen.html',
  styleUrl: './login-screen.scss'
})
export class LoginScreen implements OnInit {

  public username: string = "";
  public password: string = "";
  public type: string = "password";
  public errors: any = {};
  public load: boolean = false;

  constructor(
    public router: Router,
    private facadeService: FacadeService
  ) { }

  ngOnInit(): void {
    // Initialization logic here
  }

  public login() {
    // 1. Validar los datos del formulario localmente
    this.errors = this.facadeService.validateLoginData(this.username, this.password);
    if (Object.keys(this.errors).length > 0) {
      console.log('Errores de validación:', this.errors);
      return; // Return early if validation fails
    }

    this.load = true; // Show loading indicator

    // // 2. Si la validación pasa, llamar al servicio de login
    // this.facadeService.login(this.username, this.password).subscribe({
    //   next: (respuestaApi) => {
    //     // 3. Si el login es exitoso, guarda los datos del usuario y redirige
    //     console.log('Login exitoso!', respuestaApi);
    //     this.facadeService.saveUserData(respuestaApi);
    //     alert("Inicio de sesión exitoso");
    //     this.load = false;
    //   },
    //   error: (errorApi) => {
    //     // 4. Si el backend devuelve un error (ej. contraseña incorrecta)
    //     console.error('Fallo el inicio de sesión:', errorApi);
    //     this.errors['main'] = "Las credenciales son incorrectas"; // Example of a general error
    //     this.load = false;
    //   }
    // });

    this.facadeService.login(this.username, this.password).subscribe(
      (respuestaApi: any) => {
        // Guarda el token en el almacenamiento local - las cookies
        this.facadeService.saveUserData(respuestaApi);
        // Redirigir segun el rol
        const role = respuestaApi.rol;
        if (role === "administrador") {
          this.router.navigate(["administrador"]);
        } else if (role === "maestro") {
          this.router.navigate(["maestros"]);
        } else if (role === "alumno") {
          this.router.navigate(["alumnos"]);
        } else {
          this.router.navigate(["home"]);
        }
        this.load = false;
      },
      (errorApi: any) => {
        this.load = false;
        // Mostramos mensaje de error
        console.error('Fallo el inicio de sesión:', errorApi);
        this.errors.general = "Las credenciales son incorrectas";

      }
    )

  }

  public showPassword() {
    this.type = this.type === "password" ? "text" : "password";
  }

  public registrar() {
    this.router.navigate(["registro-usuarios"]);
  }
}
