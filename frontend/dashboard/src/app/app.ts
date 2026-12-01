import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, signal } from '@angular/core';
import { RiskProfile } from './risk-profile.model';
import { RiskProfileService } from './risk-profile.service';

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe, DecimalPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('Risk overview');
  protected readonly profiles = signal<RiskProfile[]>([]);
  protected readonly isLoading = signal(true);
  protected readonly loadError = signal<string | null>(null);
  protected readonly maxExposure = computed(() =>
    Math.max(1, ...this.profiles().map((profile) => profile.creditExposure))
  );
  protected readonly riskBreakdown = computed(() => {
    const levels = [
      { level: 'CRITICAL', color: '#a83d35' },
      { level: 'HIGH', color: '#e77b70' },
      { level: 'MODERATE', color: '#f0a43a' },
      { level: 'LOW', color: '#5b68f6' }
    ];
    const total = this.profiles().reduce((sum, profile) => sum + profile.creditExposure, 0);

    return levels.map(({ level, color }) => {
      const exposure = this.profiles()
        .filter((profile) => profile.riskLevel === level)
        .reduce((sum, profile) => sum + profile.creditExposure, 0);

      return {
        level,
        color,
        exposure,
        percentage: total === 0 ? 0 : (exposure / total) * 100
      };
    });
  });
  protected readonly riskBreakdownGradient = computed(() => {
    let stop = 0;
    const segments = this.riskBreakdown()
      .filter((item) => item.percentage > 0)
      .map((item) => {
        const start = stop;
        stop += item.percentage;
        return `${item.color} ${start}% ${stop}%`;
      });

    return segments.length > 0
      ? `conic-gradient(${segments.join(', ')})`
      : 'conic-gradient(#e8ecf2 0% 100%)';
  });
  protected readonly totalExposure = computed(() =>
    this.profiles().reduce((sum, profile) => sum + profile.creditExposure, 0)
  );
  protected readonly highRiskCount = computed(() =>
    this.profiles().filter(
      (profile) => profile.riskLevel === 'HIGH' || profile.riskLevel === 'CRITICAL'
    ).length
  );
  protected readonly averageRiskScore = computed(() => {
    const profiles = this.profiles();
    return profiles.length === 0
      ? 0
      : Math.round(profiles.reduce((sum, profile) => sum + profile.riskScore, 0) / profiles.length);
  });

  constructor(private readonly riskProfileService: RiskProfileService) {}

  ngOnInit(): void {
    this.loadProfiles();
  }

  protected loadProfiles(): void {
    this.isLoading.set(true);
    this.loadError.set(null);

    this.riskProfileService.getProfiles().subscribe({
      next: (profiles) => {
        this.profiles.set(profiles);
        this.isLoading.set(false);
      },
      error: (error: unknown) => {
        console.error('Failed to load risk profiles from the API', error);
        const apiMessage =
          error instanceof HttpErrorResponse && typeof error.error?.message === 'string'
            ? error.error.message
            : null;
        this.loadError.set(
          apiMessage ??
            (error instanceof HttpErrorResponse && error.status > 0
              ? `Could not load risk profiles (HTTP ${error.status}). Check the API and try again.`
              : 'Could not connect to the API. Make sure the backend is running, then try again.')
        );
        this.isLoading.set(false);
      }
    });
  }
}
