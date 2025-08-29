import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { dragonBallDTO } from '../interface/dragonBallInterface';
import { DragonBall } from '../interface/dragon';

@Injectable({
  providedIn: 'root'
})
export class DragonballService {
  private url = "https://dragonball-api.com/api/characters";
  private http = inject(HttpClient);
  

  obtenerDatos(): Observable<DragonBall>{
    return this.http.get<DragonBall>(this.url);
  }
  
}
