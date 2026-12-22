import { isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BmbIconService {
  private iconCache = new Map<string, string>();
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  async loadIconSvg(
    iconName: string,
    isFilled: boolean,
  ): Promise<string | null> {
    if (!this.isBrowser || !iconName || iconName.trim() === '') {
      return null;
    }

    const cleanName = iconName.trim().replace(/\s+/g, '_').toLowerCase();
    if (this.iconCache.has(cleanName)) {
      return this.iconCache.get(cleanName) || null;
    }

    const url = `/assets/icons/material-rounded/${cleanName}${isFilled ? '-fill' : ''}.svg`;

    try {
      const response = await fetch(url);

      if (response.ok) {
        const svgContent = await response.text();
        this.iconCache.set(cleanName, svgContent);
        return svgContent;
      } else {
        console.warn(
          `Icon not found: ${iconName} at ${url} (HTTP ${response.status})`,
        );
      }
    } catch (error) {
      console.error(`Failed to fetch icon from ${url}:`, error);
    }

    return null;
  }

  clearCache(): void {
    this.iconCache.clear();
  }

  getCacheSize(): number {
    return this.iconCache.size;
  }
}
