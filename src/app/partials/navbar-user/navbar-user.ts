import { Component, HostListener, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, NgClass, CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../services/facade';

@Component({
  selector: 'app-navbar-user',
  imports: [NgClass, CommonModule, RouterModule],
  templateUrl: './navbar-user.html',
  styleUrl: './navbar-user.scss',
  standalone: true
})
export class NavbarUser implements OnInit {
  public expandedMenu: string | null = null;
  public userInitial: string = '';
  public isMobileView: boolean = false;
  public showUserMenu: boolean = false;
  public mobileOpen: boolean = false;
  public userRole: string = '';

  paletteMode: 'light' | 'dark' = 'light';
  colorPalettes: { light: { [key: string]: string }, dark: { [key: string]: string } } = {
    light: {
      '--background-main': '#f4f7fb',
      '--sidebar-bg': '#23395d',
      '--navbar-bg': '#fff',
      '--text-main': '#222',
      '--table-bg': '#fff',
      '--table-header-bg': '#cfe2ff',
    },
    dark: {
      '--background-main': '#181a1b',
      '--sidebar-bg': '#1a2636',
      '--navbar-bg': '#222',
      '--text-main': '#e4ecfa',
      '--table-bg': '#222',
      '--table-header-bg': '#30507a',
    }
  };

  constructor(
    private router: Router,
    private facadeService: FacadeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    const name = this.facadeService.getUserCompleteName();
    if (name && name.length > 0) {
      this.userInitial = name.trim()[0].toUpperCase();
    } else {
      this.userInitial = '?';
    }
    this.userRole = this.facadeService.getUserGroup();
    console.log('User role from facade:', this.userRole);

    if (isPlatformBrowser(this.platformId)) {
      this.isMobileView = window.innerWidth <= 992;
      window.addEventListener('resize', () => {
        this.isMobileView = window.innerWidth <= 992;
        if (!this.isMobileView) {
          this.mobileOpen = false;
        }
      });
      // Always start with the light palette
      this.paletteMode = 'light';
      const palette = this.colorPalettes['light'];
      Object.keys(palette).forEach(key => {
        document.documentElement.style.setProperty(key, palette[key]);
      });
    }
  }

  ngOnInit(): void { }

  @HostListener('window:resize')
  onResize() {
    if (isPlatformBrowser(this.platformId)) {
      this.isMobileView = window.innerWidth <= 992;
      if (!this.isMobileView) {
        this.mobileOpen = false;
      }
    }
  }

  togglePalette() {
    if (isPlatformBrowser(this.platformId)) {
      this.paletteMode = this.paletteMode === 'light' ? 'dark' : 'light';
      const palette = this.colorPalettes[this.paletteMode];
      Object.keys(palette).forEach(key => {
        document.documentElement.style.setProperty(key, palette[key]);
      });
    }
  }

  toggleSidebar() {
    this.mobileOpen = !this.mobileOpen;
  }

  closeSidebar() {
    this.mobileOpen = false;
  }

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }

  editUser() {
    const userId = this.facadeService.getUserId();
    const userRole = this.facadeService.getUserGroup();
    this.router.navigate([`/registro-usuarios/${userRole}/${userId}`]);
    this.showUserMenu = false;
  }

  toggleMenu(menu: string) {
    this.expandedMenu = this.expandedMenu === menu ? null : menu;
  }

  closeMenu() {
    this.expandedMenu = null;
  }

  logout() {
    this.facadeService.logout().subscribe(
      () => {
        this.facadeService.destroyUser();
        this.router.navigate(['/login']);
        this.closeSidebar();
      },
      () => {
        this.facadeService.destroyUser();
        this.router.navigate(['/login']);
        this.closeSidebar();
      }
    );
  }

  isAdmin(): boolean {
    return this.userRole === 'administrador';
  }
  isTeacher(): boolean {
    return this.userRole === 'maestro';
  }
  isStudent(): boolean {
    return this.userRole === 'alumno';
  }
  canSeeAdminItems(): boolean {
    return this.isAdmin();
  }
  canSeeTeacherItems(): boolean {
    return this.isAdmin() || this.isTeacher();
  }
  canSeeStudentItems(): boolean {
    return this.isAdmin() || this.isTeacher() || this.isStudent();
  }
  canSeeHomeItem(): boolean {
    return this.isAdmin() || this.isTeacher();
  }
  canSeeRegisterItem(): boolean {
    return this.isAdmin() || this.isTeacher();
  }
  canSeeMateriasItem(): boolean {
    return this.isAdmin() || this.isTeacher();
  }
  canSeeRegisterMateriasAction(): boolean {
    return this.isAdmin();
  }

  // Materias dropdown state
  public materiasOpen: boolean = false;

  toggleMaterias() {
    this.materiasOpen = !this.materiasOpen;
  }
}
