import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { environment } from '../enviroments/enviroments';
import { LeaguesComponent } from './leagues/leagues.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, LeaguesComponent],
  providers: [],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})

export class AppComponent {
  title = 'beSoccer';
  srcLogo = environment.urlLogo;
}
