import { Component, computed, input } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../../data/events';
import { findEvent } from '../../data/event-logic';

@Component({
  selector: 'app-event-details',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.component.html',
  styleUrl: './event-details.component.css'
})
export class EventDetailsComponent {
  readonly id = input<string>();
  readonly event = computed(() => findEvent(EVENTS, this.id()));
}

