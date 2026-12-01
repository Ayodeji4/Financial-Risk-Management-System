import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { RiskProfile } from './risk-profile.model';

@Injectable({ providedIn: 'root' })
export class RiskProfileService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/risk-profiles';

  getProfiles(): Observable<RiskProfile[]> {
    return this.http.get<RiskProfile[]>(this.apiUrl);
  }
}
