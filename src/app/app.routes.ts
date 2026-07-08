import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { OurStoryComponent } from './our-story/our-story.component';
import { DestinationsComponent } from './destinations/destinations.component';
import { CuratedCollectionsComponent } from './curated-collections/curated-collections.component';
import { ExperencesComponent } from './experences/experences.component';

export const routes: Routes = [
   {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home'
  },

  {
    path:'home',
    component:HomeComponent
  },
  {
    path:'ourstory',
    component:OurStoryComponent
  },
  {
    path:'destinations',
    component:DestinationsComponent
  },
  {
    path:'curated',
    component:CuratedCollectionsComponent
  },
  {
    path:'experiences',
    component:ExperencesComponent
  }

];


