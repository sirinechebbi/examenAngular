import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatTabsModule
  ],
  templateUrl: './accueil.html',
  styleUrls: ['./accueil.scss']
})
export class accueil {
  gridItems = [
    { title: 'Dashboard', color: '#667eea' },
    { title: 'Rapports', color: '#764ba2' },
    { title: 'Paramètres', color: '#f093fb' },
    { title: 'Utilisateurs', color: '#4facfe' }
  ];
  logout() {
    console.log('Déconnexion');
  }
}
