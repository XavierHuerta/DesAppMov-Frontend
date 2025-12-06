
import { Component, HostListener, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../services/facade';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss'
})
export class Sidebar implements OnInit {

  mobileOpen = false;
  isMobileView = window.innerWidth < 900;
  userRole: string = '';

  constructor(
    private router: Router,
    private facadeService: FacadeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) { }

  ngOnInit(): void {
    console.log('--- SIDEBAR INIT ---');
    console.log('Platform ID:', this.platformId);
    console.log('Is this browser?', isPlatformBrowser(this.platformId));

    if (isPlatformBrowser(this.platformId)) {
      this.userRole = this.facadeService.getUserGroup();
      // Normalize to lowercase to avoid case issues
      if (this.userRole) {
        this.userRole = this.userRole.toLowerCase();
      }
      console.log('User role in sidebar:', this.userRole);
    }
  }

  @HostListener('window:resize')
  onResize() {
    this.isMobileView = window.innerWidth < 900;
    if (!this.isMobileView) {
      this.mobileOpen = false;
    }
  }

  toggleSidebar() {
    this.mobileOpen = !this.mobileOpen;
  }

  // Estado para el dropdown de materias
  materiasOpen = false;

  toggleMaterias() {
    this.materiasOpen = !this.materiasOpen;
  }

  closeSidebar() {
    this.mobileOpen = false;
  }

  logout() {
    this.facadeService.logout().subscribe(
      (response) => {
        console.log('Logout successful');
        this.facadeService.destroyUser();
        this.router.navigate(['/login']);
        this.closeSidebar();
      },
      (error) => {
        console.error('Logout error:', error);
        // Fallback: clear local data and navigate anyway
        this.facadeService.destroyUser();
        this.router.navigate(['/login']);
        this.closeSidebar();
      }
    );
  }

  // Helper methods to check user roles
  isAdmin(): boolean {
    return this.userRole === 'administrador';
  }

  isTeacher(): boolean {
    return this.userRole === 'maestro';
  }

  isStudent(): boolean {
    return this.userRole === 'alumno';
  }

  // Check if user can see admin-only items
  canSeeAdminItems(): boolean {
    return this.isAdmin();
  }

  // Check if user can see teacher-level items
  canSeeTeacherItems(): boolean {
    return this.isAdmin() || this.isTeacher();
  }

  // Check if user can see all items (admin, teacher, student)
  canSeeStudentItems(): boolean {
    return this.isAdmin() || this.isTeacher() || this.isStudent();
  }

  // Check if user can see materias items
  canSeeMateriasItem(): boolean {
    return this.isAdmin() || this.isTeacher();
  }

  // Check if user can see Inicio (admin and teacher only, not student)
  canSeeHomeItem(): boolean {
    return this.isAdmin() || this.isTeacher();
  }

  canSeeRegisterItem(): boolean {
    return this.isAdmin() || this.isTeacher();
  }

}
