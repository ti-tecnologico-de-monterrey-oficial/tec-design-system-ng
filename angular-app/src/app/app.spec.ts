import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { appRoutes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render only the root router outlet', () => {
    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).not.toBeNull();
  });

  it('should preserve the laboratory, document preview, dashboard and room reservation routes', () => {
    expect(appRoutes.map(({ path }) => path)).toEqual([
      'template/pdf-js',
      'reserva-salas',
      'dashboard',
      'vista-previa/:exampleId',
      '',
      '**',
    ]);
  });
});
