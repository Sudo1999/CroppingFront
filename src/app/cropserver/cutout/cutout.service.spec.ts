// Generate code (Ctrl+I), or select a Language (Ctrl+K M). Start typîng to dismiss or don't show this again.
// Contenu généré par Gemini :

import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Cutout } from '../cutout/cutout';
import { CutoutService } from './cutout.service';

describe('CutoutService', () => {
  let service: CutoutService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        CutoutService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(CutoutService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Vérifie qu'aucune requête HTTP n'est restée en attente
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should send a POST request with FormData and return a Blob', () => {
    const mockFile = new File(['dummy content'], 'test.png', { type: 'image/png' });
    const mockCutout = new Cutout(10, 20, 30, 40);
    const mockResponseBlob = new Blob(['result'], { type: 'image/png' });

    service.process(mockFile, mockCutout).subscribe((res) => {
      expect(res).toEqual(mockResponseBlob);
    });

    const req = httpMock.expectOne('http://localhost:8080/api/cutout/process');
    expect(req.request.method).toBe('POST');
    expect(req.request.body instanceof FormData).toBeTrue();

    req.flush(mockResponseBlob); // Simule la réponse du serveur
  });
});
