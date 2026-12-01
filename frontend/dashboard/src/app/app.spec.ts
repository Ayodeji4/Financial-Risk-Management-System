import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { App } from './app';
import { RiskProfile } from './risk-profile.model';
import { RiskProfileService } from './risk-profile.service';

describe('App', () => {
  const profiles: RiskProfile[] = [
    {
      id: 1,
      name: 'Northstar Retail',
      type: 'Customer',
      creditExposure: 1250000,
      riskScore: 72,
      riskLevel: 'HIGH'
    },
    {
      id: 2,
      name: 'Meridian Logistics',
      type: 'Company',
      creditExposure: 840000,
      riskScore: 48,
      riskLevel: 'MODERATE'
    },
    {
      id: 3,
      name: 'Atlas Capital',
      type: 'Company',
      creditExposure: 420000,
      riskScore: 21,
      riskLevel: 'LOW'
    }
  ];
  let riskProfileService: jasmine.SpyObj<RiskProfileService>;

  beforeEach(async () => {
    riskProfileService = jasmine.createSpyObj<RiskProfileService>('RiskProfileService', [
      'getProfiles'
    ]);
    riskProfileService.getProfiles.and.returnValue(of(profiles));

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: RiskProfileService, useValue: riskProfileService }]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
    expect(riskProfileService.getProfiles).toHaveBeenCalled();
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Risk overview');
    expect(compiled.querySelector('.metrics strong')?.textContent).toContain('2.51');
  });

  it('should render portfolio exposure and classification charts', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('.bar-chart')).toBeTruthy();
    expect(compiled.querySelector('.pie-chart')).toBeTruthy();
    expect(compiled.querySelector('.bar-chart')?.textContent).toContain('Northstar Retail');
  });

  it('should show an error and retry option when the API request fails', () => {
    riskProfileService.getProfiles.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 0 }))
    );
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('[role="alert"]')?.textContent).toContain(
      'Could not connect to the API'
    );
    expect(compiled.querySelector('[role="alert"] button')?.textContent).toContain('Retry');
  });

  it('should display the API message when the database is unavailable', () => {
    const message = 'The database is not connected. Start or connect the database, then retry.';
    riskProfileService.getProfiles.and.returnValue(
      throwError(() => new HttpErrorResponse({ status: 503, error: { message } }))
    );
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain(message);
  });
});
