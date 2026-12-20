import { Routes } from '@angular/router';

import { homeRoutes } from '@awdlab/home';
import { projectsRoutes } from '@awdlab/projects';
import { timelineRoutes } from '@awdlab/timeline';

export const routes: Routes = [...homeRoutes, ...projectsRoutes, ...timelineRoutes];
