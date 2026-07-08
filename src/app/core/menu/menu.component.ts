import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {MatListModule} from '@angular/material/list';
import {MatDividerModule} from '@angular/material/divider';

@Component({
  selector: 'app-menu',
  imports: [
    RouterLink,
    MatListModule,
    MatDividerModule
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent {

}
