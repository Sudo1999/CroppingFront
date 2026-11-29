// Generate code (Ctrl+I), or select a Language (Ctrl+K M). Start typîng to dismiss or don't show this again.
// Contenu généré par Gemini :
// Comme CutoutComponent injecte CutoutService (qui utilise HttpClient), il faut simuler ce service dans le TestBed pour éviter toute erreur de dépendance.

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CutoutComponent } from './cutout.component';
import { CutoutService } from './cutout.service';

describe('CutoutComponent', () => {
  let component: CutoutComponent;
  let fixture: ComponentFixture<CutoutComponent>;
  let cutoutServiceSpy: jasmine.SpyObj<CutoutService>;

  beforeEach(async () => {
    // Création d'un mock minimaliste de CutoutService
    cutoutServiceSpy = jasmine.createSpyObj('CutoutService', ['process']);
    cutoutServiceSpy.process.and.returnValue(of(new Blob()));

    await TestBed.configureTestingModule({
      imports: [CutoutComponent],
      providers: [
        { provide: CutoutService, useValue: cutoutServiceSpy }
        // cutoutServiceSpy simule CutoutService et sa méthode process() sans déclencher de véritable appel HTTP
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CutoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize cutout with default values (25, 25, 50, 50)', () => {
    expect(component.cutout.upX).toBe(25);
    expect(component.cutout.upY).toBe(25);
    expect(component.cutout.width).toBe(50);
    expect(component.cutout.height).toBe(50);
  });
});
