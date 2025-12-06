import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

// Importaciones de Angular Material

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule} from '@angular/material/divider';
import { MatCardModule} from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';

import { getSpanishPaginatorIntl } from './shared/spanish-paginator-intl';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { CookieService } from 'ngx-cookie-service';
// Modulo para las gráficas
import { provideCharts, withDefaultRegisterables } from 'ng2-charts';
import { NgModule } from '@angular/core';


@Component({
  selector: 'app-root',
  providers:[
    CookieService,
    {provide: MatPaginatorIntl, useValue: getSpanishPaginatorIntl()},
    provideCharts(withDefaultRegisterables()),

  ],
  imports: [RouterOutlet,
    MatButtonModule,
    MatDividerModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    FormsModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('web-movil-escolar-webapp');
}
