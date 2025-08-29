import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { DragonballService } from '../service/dragonball.service';
import { dragonBallDTO } from '../interface/dragonBallInterface';
import { CommonModule, TitleCasePipe } from '@angular/common';
import { RouterModule } from '@angular/router';



@Component({
  selector: 'app-personajes-list',
  standalone: true,
  imports: [RouterModule, CommonModule, ],
  templateUrl: './personajes-list.html',
  styleUrl: './personajes-list.css',

})
export class PersonajesList implements OnInit{
  personajesService = inject(DragonballService)
  personajes: dragonBallDTO[] = [];

  ngOnInit(): void {
    this.obtenerTotalPersonajes()
  }

  obtenerTotalPersonajes() {
    this.personajesService.obtenerDatos().subscribe(res => {
      // La API devuelve directamente un array de dragonBallDTO
      console.log(this.personajes);
      this.personajes = Array.isArray(res.items) ? res.items : [];
    });
  }


}
