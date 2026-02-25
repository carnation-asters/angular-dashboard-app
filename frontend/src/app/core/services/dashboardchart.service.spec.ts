import { TestBed } from '@angular/core/testing';

import { DashboardchartService } from './dashboardchart.service';

describe('DashboardchartService', () => {
  let service: DashboardchartService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DashboardchartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
