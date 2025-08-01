import { Component } from '@angular/core';
import { Country, LeagueResponse } from '../core/interfaces';
import { SoccerApiService } from '../core/service/soccer-api.service';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { LoaderComponent } from '../shared/loader/loader.component';
import { MatPaginatorModule } from '@angular/material/paginator';

@Component({
  selector: 'app-leagues',
  standalone: true,
  imports: [
    RouterLink, 
    LoaderComponent,
    MatPaginatorModule
  ],
  providers: [SoccerApiService],
  templateUrl: './leagues.component.html',
  styleUrl: './leagues.component.scss'
})

export class LeaguesComponent {
  public leagues: LeagueResponse[] = [];
  public countries: Country[] = [];
  public isLoading: boolean = false;

  constructor(private readonly soccerApiService: SoccerApiService) {}

  ngOnInit(): void {
    this.getCountries();
  }
  
  getCountries() {
    this.isLoading = true;
    this.soccerApiService.getCountryLeague()
    .pipe(
      finalize(() => this.isLoading = false)
    )
    .subscribe({
      next: (response) => {
        console.log({response});

        const countries = response.response.map((league) => league.country);
        const uniqueCountries = countries.filter((country, index, self) =>
          index === self.findIndex((c) => c.name === country.name)
        );
        console.log(uniqueCountries);
        this.countries = uniqueCountries.splice(0, 30);
      },
      error(err) {
        console.error(err)
      },
    })
  }

  getLeagueByCountry(country: string) {
    this.isLoading = true;
    this.soccerApiService.getLeaguesByCountry(country).pipe(
      finalize(() => this.isLoading = false)
    ).subscribe({    
      next: (response) => {
        const leagues = response.response;
        console.log(leagues);
        this.leagues = leagues;
      },
      error(err) {
        console.error(err)
      },
    })
  }
}