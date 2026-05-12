import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { VideoGame, VideoGameService } from '../../services/video-games.service';

@Component({
  selector: 'app-enrollments',
  standalone: false,
  styleUrl: './enrollments.component.css',

  templateUrl: './enrollments.component.html'
})
export class EnrollmentsComponent implements OnInit {
  games: VideoGame[] = [];
  game: VideoGame = this.createEmptyGame();
  editMode = false;


  constructor(private service: VideoGameService) { }


  ngOnInit() {
    this.load();
  }


  load() {
    this.service.getAll().subscribe(data => this.games = data);
  }


  save(form?: NgForm) {
    if (this.editMode) {
      this.service.update(this.game.id!, this.game)
        .subscribe(() => {
          this.load();
          this.editMode = false;
          if (form) form.resetForm();
        });
    } else {
      this.service.create(this.game)
        .subscribe(() => {
          this.load();
          if (form) form.resetForm();
        });
    }


    this.game = this.createEmptyGame();
  }


  edit(game: VideoGame) {
    this.game = { ...game };
    this.editMode = true;
  }


  delete(id: number) {
    this.service.delete(id)
      .subscribe(() => this.load());
  }

  private createEmptyGame(): VideoGame {
    return {
      title: '',
      genre: '',
      platform: '',
      studio: '',
      releaseYear: null,
      price: null,
      stock: null,
      rating: null,
      imageUrl: '',
      description: ''
    };
  }
}
