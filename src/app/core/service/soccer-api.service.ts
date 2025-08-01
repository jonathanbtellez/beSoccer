import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../enviroments/enviroments';
import { LeaguesInfo, TeamsResponse } from '../interfaces';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SoccerApiService {

  constructor(private readonly http: HttpClient) { }

  getCountryLeague(): Observable<LeaguesInfo>{
      return this.http.get<LeaguesInfo>(`${environment.urlApi}/leagues`, {
      headers: {
        "x-rapidapi-host": "v3.football.api-sports.io",
		    "x-rapidapi-key": environment.apiKey
      }
    });
  }

  getLeaguesByCountry(country: string): Observable<LeaguesInfo> {
    return this.http.get<LeaguesInfo>(`${environment.urlApi}/leagues?country=${country}`, {
      headers: {
        "x-rapidapi-host": "v3.football.api-sports.io",
		    "x-rapidapi-key": environment.apiKey
      }
    });
  }

  getTeamByIdLeague(id: String): Observable<TeamsResponse>{
    return this.http.get<TeamsResponse>(`${environment.urlApi}/teams?league=39&season=2023`, {
      headers: {
        "x-rapidapi-host": "v3.football.api-sports.io",
		    "x-rapidapi-key": environment.apiKey
      }
    });
  }

  getTeamDetailById(id: String): Observable<TeamsResponse>{
    return this.http.get<TeamsResponse>(`${environment.urlApi}/teams?league=39`);
  }
}
