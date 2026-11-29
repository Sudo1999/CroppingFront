/*
Le service (@Injectable({ providedIn: 'root' })) est le chef d'orchestre métier et réseau. Il regroupe tout ce qui ne dépend pas directement de l'affichage HTML :
• Appels HTTP vers le back-end : Envoyer le fichier image et les coordonnées Cutout au serveur Spring Boot via HttpClient (POST api/cutout/process).
• Calculs et transformations complexes : Convertir les coordonnées relatives (0–100 %) en pixels réels avant l'envoi, ou préparer un objet FormData.
• Partage d'état : Conserver ou partager des données entre composants (par exemple entre le composant parent avec les radio-boutons et un autre composant).
*/
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cutout } from '../cutout/cutout';

@Injectable({
  providedIn: 'root'
})
export class CutoutService {

  ////  ==== Méthode /process ====  ////
  
  private apiUrl = 'http://localhost:8080/cutout/process';
  constructor( private http: HttpClient ) { }

  process(file: File, cutout: Cutout): Observable<Blob> {
    // Le back reçoit l'image complète, non recadrée, et le cutout qui est l'instruction de découpage exprimée en JSON :
    
    const cutoutBlob = new Blob([JSON.stringify(cutout)], { type: 'application/json' });
    const formData: FormData = new FormData();
    formData.append('initialfile', file, file.name);
    formData.append('cutout', cutoutBlob);  // → {"upX":..,"upY":..,"width":..,"height":..}

    return this.http.post(this.apiUrl, formData, {
      responseType: 'blob'
    });
  }
}
