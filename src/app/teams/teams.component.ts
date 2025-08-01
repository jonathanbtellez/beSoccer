import { Component, OnInit } from '@angular/core';
import { SoccerApiService } from '../core/service/soccer-api.service';
import { Team } from '../core/interfaces';
import { ActivatedRoute, Router } from '@angular/router';
import {MatTableModule} from '@angular/material/table';
import {MatBadgeModule} from '@angular/material/badge';

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [MatTableModule, MatBadgeModule],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.scss'
})
export class TeamsComponent implements OnInit {

  teams: Team[] = []
  displayedColumns: string[] = ['name','short_name', 'flag', 'shield'];

  constructor(
    private readonly soccerService: SoccerApiService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ){}

  ngOnInit(): void {
    this.route.paramMap.subscribe(paramMap => {
      const id = paramMap.get('id')!;
      this.soccerService.getTeamByIdLeague(id).subscribe({
        next: (response) => {
          console.log({response})
          this.teams = response.team
        },
        error: (err) => {
          console.log(err)
        }
      })
    });
  }

  goToDetail(id: Number) {
    this.router.navigate(['team', id]);
  }

}
