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

  it('should serve the gallery at the root, the dashboard and the playground on their own paths', () => {
    expect(appRoutes.map(({ path }) => path)).toEqual([
      'sandbox',
      'dashboard',
      'vista-previa/:exampleId',
      '',
      '**',
    ]);
  });
});
