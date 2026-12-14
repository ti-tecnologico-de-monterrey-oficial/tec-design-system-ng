import { inject, Injectable } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';

export const DASHBOARD_OVERVIEW_URL = '/dashboard';
export const DASHBOARD_CALENDAR_URL = `${DASHBOARD_OVERVIEW_URL}/calendar`;
export const DASHBOARD_NOTIFICATIONS_URL = `${DASHBOARD_OVERVIEW_URL}/notifications`;

@Injectable()
export class DashboardFlow {
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  openFullScreen(path: string, queryParams?: Record<string, string>): void {
    void this.router.navigate([path], { queryParams });
  }

  backToOverview(): void {
    const previousUrl = this.router
      .lastSuccessfulNavigation()
      ?.previousNavigation?.finalUrl?.toString();

    if (previousUrl === DASHBOARD_OVERVIEW_URL) {
      this.location.back();
      return;
    }
    void this.router.navigateByUrl(DASHBOARD_OVERVIEW_URL);
  }
}
