import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Episode {
  id: number;
  label: string;
  start: Date;
  end: Date;
  type: 'A' | 'B';
}

@Injectable({ providedIn: 'root' })
export class MockDataService {
  private episodes: Episode[] = [
    { id: 1, label: 'Episodio A', start: new Date('2025-01-10'), end: new Date('2025-02-05'), type: 'A' },
    { id: 2, label: 'Episodio B', start: new Date('2025-03-01'), end: new Date('2025-04-15'), type: 'B' },
  ];

  getEpisodes(): Observable<Episode[]> {
    return of(this.episodes);
  }

  getCurrentBox(): Observable<{ start: Date; end: Date }> {
    return of({
      start: new Date('2025-02-10'),
      end: new Date('2025-02-25')
    });
  }
}
