import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';

import { VideoGameService } from './video-games.service';

describe('VideoGameService', () => {
  let service: VideoGameService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(VideoGameService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
