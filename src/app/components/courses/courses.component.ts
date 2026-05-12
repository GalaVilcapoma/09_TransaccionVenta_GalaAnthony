import { Component } from '@angular/core';

@Component({
  selector: 'app-courses',
  standalone: false,
  templateUrl: './courses.component.html',
  styleUrl: './courses.component.css'
})
export class CoursesComponent {

  courses = [
    { name: 'Skybound Legacy', description: 'Aventura y exploracion en islas flotantes.' },
    { name: 'Neon Drift', description: 'Carreras arcade con sintetizadores y luces neon.' },
    { name: 'Cipher Ops', description: 'Sigilo tactico con misiones cooperativas.' }
  ];

}
