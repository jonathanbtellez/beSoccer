import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SoccerApiService } from '../core/service/soccer-api.service';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [],
  templateUrl: './team.component.html',
  styleUrl: './team.component.scss'
})
export class TeamComponent {
  teams: any[] = []
  displayedColumns: string[] = ['name','short_name', 'flag', 'shield'];

  constructor(
    private readonly soccerService: SoccerApiService,
    private readonly route: ActivatedRoute,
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
}
