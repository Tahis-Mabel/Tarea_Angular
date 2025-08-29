import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { PersonajesList } from './personajes-list/personajes-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,PersonajesList,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'prueba';
}
