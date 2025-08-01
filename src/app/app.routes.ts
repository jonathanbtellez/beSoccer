import { Routes } from '@angular/router';
import { TeamsComponent } from './teams/teams.component';
import { TeamComponent } from './team/team.component';

export const routes: Routes = [
    {
        path: 'league/:id',
        component: TeamsComponent
    },
    {
        path: 'team/:id',
        component: TeamComponent
    }
];
