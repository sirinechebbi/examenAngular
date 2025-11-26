import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './connexion.html',
  styleUrls: ['./connexion.scss'],
})
export class Connexion {
  email: string = '';
  password: string = '';
  constructor(
    private router: Router
  ) {}
  
  onSubmit() {
    if (this.email && this.password) {
      console.log('Connexion réussie', { email: this.email, password: this.password });
      this.router.navigate(['/accueil']);
    }
  }
}

