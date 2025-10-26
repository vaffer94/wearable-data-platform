import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { Timeline, DataItem } from 'vis-timeline/standalone';
import { DataSet } from 'vis-data';
import { MockDataService } from '../../core/mock-data.service';

@Component({
  selector: 'app-timeline-ruler',
  templateUrl: './timeline-ruler.html',
  styleUrls: ['./timeline-ruler.scss']
})
export class TimelineRulerComponent implements AfterViewInit {
  @ViewChild('timeline', { static: true }) timelineEl!: ElementRef;

  private timeline!: Timeline;
  private items: DataSet<DataItem>;

  constructor(private mock: MockDataService) {
    this.items = new DataSet<DataItem>([]);
  }

  ngAfterViewInit() {
    this.mock.getEpisodes().subscribe(episodes => {
      this.items.add(episodes.map(e => ({
        id: e.id,
        content: e.label,
        start: e.start,
        end: e.end,
        className: `episodio tipo-${e.type.toLowerCase()}`
      })));

      this.mock.getCurrentBox().subscribe(box => {
        this.items.add({
          id: 'mobile',
          content: '',
          start: box.start,
          end: box.end,
          className: 'mobile-box'
        });
      });

      this.initTimeline();
    });
  }

  private initTimeline() {
    this.timeline = new Timeline(this.timelineEl.nativeElement, this.items, {
      start: new Date('2025-01-01'),
      end: new Date('2025-06-01'),
      showCurrentTime: false,
      stack: false,
      editable: { updateTime: true },
      selectable: false,
    });

    this.timeline.on('click', (props: any) => {
      if (!props.time) return;
      const duration = 10 * 24 * 60 * 60 * 1000;
      const start = new Date(props.time - duration / 2);
      const end = new Date(props.time + duration / 2);
      this.items.update({ id: 'mobile', start, end });
    });
  }
}
