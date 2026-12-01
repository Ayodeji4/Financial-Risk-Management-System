import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { RiskProfile } from './risk-profile.model';
import { RiskProfileService } from './risk-profile.service';

describe('RiskProfileService', () => {
  let httpTestingController: HttpTestingController;
  let service: RiskProfileService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    httpTestingController = TestBed.inject(HttpTestingController);
    service = TestBed.inject(RiskProfileService);
  });

  afterEach(() => httpTestingController.verify());

  it('fetches profiles from the Spring Boot endpoint', () => {
    const profiles: RiskProfile[] = [
      {
        id: 1,
        name: 'Northstar Retail',
        type: 'Customer',
        creditExposure: 1250000,
        riskScore: 72,
        riskLevel: 'HIGH'
      }
    ];
    let response: RiskProfile[] | undefined;

    service.getProfiles().subscribe((result) => (response = result));

    const request = httpTestingController.expectOne(
      'http://localhost:8080/api/risk-profiles'
    );
    expect(request.request.method).toBe('GET');
    request.flush(profiles);
    expect(response).toEqual(profiles);
  });
});
