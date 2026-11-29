// cutout.component.ts
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Cutout } from './cutout';
import { CutoutService } from './cutout.service';

@Component({
  selector: 'app-cutout',
  templateUrl: './cutout.component.html',
  styleUrls: ['./cutout.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: true,
  imports: [FormsModule]
})
export class CutoutComponent {

  ////  ==== Méthode /process ====  ////

  public initialfile!: File;   // ! certifie que la variable aura une valeur, même si elle n'est pas initialisée ici
  public initialWidth?: number;  // ? autorise la variable à rester undefined
  public initialHeight?: number;
  public imagePreviewUrl?: string;
  public cutout!: Cutout;
  public processedCutout!: Blob;

  constructor(private cutoutService: CutoutService) {
    this.cutout = new Cutout(25, 25, 50, 50);
  }

  fileChange(event: any): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      return;
    }
    this.initialfile = input.files[0];

    if (this.imagePreviewUrl) {
      URL.revokeObjectURL(this.imagePreviewUrl);
    }
    this.imagePreviewUrl = URL.createObjectURL(this.initialfile);

    const img = new Image();
    img.onload = () => {
      this.initialWidth = img.naturalWidth;     // Largeur réelle en pixels (X)
      this.initialHeight = img.naturalHeight;   // Hauteur réelle en pixels (Y)

      console.log(`Dimensions de l'image initiale : ${this.initialWidth} x ${this.initialHeight} px`);
      console.log(`Valeur de this.imagePreviewUrl : ${this.imagePreviewUrl}`);
    };
    img.src = this.imagePreviewUrl;
  }

  onUpXChange(value: number, model: NgModel): void {
    this.cutout.upX = value;      // Déclenche le setter et le clamp  
    if (model.valueAccessor) {    // Force l'input HTML à afficher la valeur corrigée
      model.valueAccessor.writeValue(this.cutout.upX);
    }
  }
  onUpYChange(value: number, model: NgModel): void {
    this.cutout.upY = value;
    if (model.valueAccessor) {
      model.valueAccessor.writeValue(this.cutout.upY);
    }
  }
  onWidthChange(value: number, model: NgModel): void {
    this.cutout.width = value;
    if (model.valueAccessor) {
      model.valueAccessor.writeValue(this.cutout.width);
    }
  }
  onHeightChange(value: number, model: NgModel): void {
    this.cutout.height = value;
    if (model.valueAccessor) {
      model.valueAccessor.writeValue(this.cutout.height);
    }
  }

  clearFields(): void {
    this.cutout = new Cutout(0, 0, 0, 0);
  }

  processCutout(): void {
    this.cutoutService.process(this.initialfile, this.cutout).subscribe({
      next: (data: Blob) => {   // Le type 'blob' annonce qu'on attend en retour des octets binaires (l'image résultat)
        this.processedCutout = data;
      },
      error: (error) => {
        console.error('Error processing cutout', error);
      }
    });
  }

  getCutoutUrl(): void {
  }
}

/*
La transmission : CutoutService.process(file, cutout)

Il construit un FormData multipart avec deux parties :

formData.append('file', file, file.name);
formData.append('cutout', JSON.stringify(cutout));   // → {"upX":..,"upY":..,"width":..,"height":..}
return this.http.post(this.apiUrl, formData, { responseType: 'blob' });

Le fichier brut voyage (le back recevra l'image complète, jamais recadrée), et le cutout est l'instruction de découpage exprimée en JSON. Le responseType: 'blob' annonce qu'on attend en retour des octets binaires (l'image résultat), pas du JSON.
*/
