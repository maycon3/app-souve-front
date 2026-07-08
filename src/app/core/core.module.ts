import { NgModule } from "@angular/core";
import {MatCardModule} from '@angular/material/card';
import {MatIconModule} from '@angular/material/icon';

@NgModule({
  imports: [
    MatIconModule,
    MatCardModule
  ],
  exports:[
    MatIconModule,
    MatCardModule
  ]
})
export class CoreModule {}
