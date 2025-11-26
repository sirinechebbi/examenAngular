import { RouterModule,Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { accueil } from './accueil/accueil';
import { Connexion } from './connexion/connexion';
import { Inscription } from './inscription/inscription';
export const routes: Routes = [
    {path :'',redirectTo:'/connexion',pathMatch:'full'},
    {path:'connexion',component:Connexion},
    {path:'inscription',component:Inscription},
    {path:'accueil',component:accueil}
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}