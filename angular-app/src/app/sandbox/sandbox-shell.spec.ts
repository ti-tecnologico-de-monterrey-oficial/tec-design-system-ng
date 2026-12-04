import { TestBed } from '@angular/core/testing';
import { SandboxShell } from './sandbox-shell';
import { provideRouter } from '@angular/router';
import { By } from '@angular/platform-browser';
import { BmbSidebarComponent } from 'ui-angular';
import { sidebarOptions } from '../sidebarOptions';

describe('SandboxShell', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SandboxShell],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the sandbox shell and sidebar navigation', async () => {
    const fixture = TestBed.createComponent(SandboxShell);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('bmb-top-bar')).not.toBeNull();
    expect(compiled.querySelector('main router-outlet')).not.toBeNull();
    const sidebar = fixture.debugElement.query(By.directive(BmbSidebarComponent));
    expect(sidebar).not.toBeNull();
    expect(sidebar.componentInstance.elements()).toEqual(sidebarOptions);
  });
});
