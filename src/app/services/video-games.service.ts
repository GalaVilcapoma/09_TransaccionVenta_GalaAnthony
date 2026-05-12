import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface VideoGame {
  id?: number;
  title: string;
  genre?: string;
  platform?: string;
  studio?: string;
  releaseYear?: number | null;
  price?: number | null;
  stock?: number | null;
  rating?: number | null;
  imageUrl?: string;
  description?: string;
}

@Injectable({
  providedIn: 'root'
})
export class VideoGameService {

  private apiUrl = 'http://localhost:8081/api/games';
  constructor(private http: HttpClient) { }

  //GET - listar

  getAll(): Observable<VideoGame[]> {
    return this.http.get<VideoGame[]>(this.apiUrl);
  }

  //POST - crear
  create(game: VideoGame): Observable<VideoGame> {
    return this.http.post<VideoGame>(this.apiUrl, game);
  }

  //PUT - actualizar
  update(id: number, game: VideoGame): Observable<VideoGame> {
    return this.http.put<VideoGame>(`${this.apiUrl}/${id}`, game);
  }

  //DELETE - eliminar
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
