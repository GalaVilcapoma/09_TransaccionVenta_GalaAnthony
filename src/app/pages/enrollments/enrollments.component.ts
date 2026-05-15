import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { VideoGame, VideoGameService } from '../../services/video-games.service';

@Component({
  selector: 'app-enrollments',
  standalone: false,
  styleUrl: './enrollments.component.css',

  templateUrl: './enrollments.component.html'
})
export class EnrollmentsComponent implements OnInit {
  games: VideoGame[] = [];
  editMode = false;
  submitted = false;
  enrollForm: FormGroup;
  private editingId: number | null = null;

  constructor(private service: VideoGameService, private formBuilder: FormBuilder) {
    this.enrollForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      genre: [''],
      platform: [''],
      studio: [''],
      releaseYear: [null, [Validators.min(1970)]],
      price: [null, [Validators.min(0)]],
      stock: [null, [Validators.min(0)]],
      rating: [null, [Validators.min(0), Validators.max(10)]],
      imageUrl: [''],
      description: ['']
    });
  }


  ngOnInit() {
    this.load();
  }


  load() {
    this.service.getAll().subscribe(data => this.games = data);
  }


  save() {
    this.submitted = true;
    if (this.enrollForm.invalid) {
      this.enrollForm.markAllAsTouched();
      return;
    }

    const payload: VideoGame = {
      ...this.createEmptyGame(),
      ...this.enrollForm.getRawValue()
    };

    if (this.editMode && this.editingId !== null) {
      this.service.update(this.editingId, payload)
        .subscribe(() => this.afterSave());
    } else {
      this.service.create(payload)
        .subscribe(() => this.afterSave());
    }
  }


  edit(game: VideoGame) {
    this.editMode = true;
    this.editingId = game.id ?? null;
    this.submitted = false;
    this.enrollForm.reset();
    this.enrollForm.patchValue({
      title: game.title ?? '',
      genre: game.genre ?? '',
      platform: game.platform ?? '',
      studio: game.studio ?? '',
      releaseYear: game.releaseYear ?? null,
      price: game.price ?? null,
      stock: game.stock ?? null,
      rating: game.rating ?? null,
      imageUrl: game.imageUrl ?? '',
      description: game.description ?? ''
    });
  }


  delete(id: number) {
    this.service.delete(id)
      .subscribe(() => this.load());
  }

  isInvalid(controlName: string): boolean {
    const control = this.enrollForm.get(controlName);
    return !!control && control.invalid && (control.touched || this.submitted);
  }

  isValid(controlName: string): boolean {
    const control = this.enrollForm.get(controlName);
    return !!control && control.valid && (control.touched || this.submitted);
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

  private afterSave() {
    this.load();
    this.editMode = false;
    this.editingId = null;
    this.submitted = false;
    this.enrollForm.reset();
  }
}
