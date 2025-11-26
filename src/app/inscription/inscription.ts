import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-inscription',
  standalone: true,
  templateUrl: './inscription.html',
  styleUrls: ['./inscription.scss'],
  imports: [CommonModule, FormsModule]
})
export class Inscription {
  nom: string = '';
  email: string = '';
  password: string = '';

  constructor(
    private router: Router
  ) {}

  Inscrit() {
    if (this.nom && this.email && this.password) {
      console.log('Inscription réussie', {
        nom: this.nom,
        email: this.email,
        password: this.password
      });
      this.router.navigate(['/connexion']);
    }
  }
}