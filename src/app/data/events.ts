import type { Event } from '../models/event';

export const EVENTS: Event[] = [
  { id: 1, title: 'TypeScript Workshop', category: 'Workshop', date: '2027-01-16T10:00:00', place: 'ESPRIT Campus, Lab A', price: 0, imageUrl: 'assets/typescript.png', description: 'Learn TypeScript fundamentals, including types, interfaces and practical examples. Bring your laptop and build a small project with fellow students.' },
  { id: 2, title: 'Artificial Intelligence Conference', category: 'Talk', date: '2027-01-20T14:00:00', place: 'ESPRIT Auditorium', price: 15, imageUrl: 'assets/ai.png', description: 'Discover how artificial intelligence is changing everyday life and engineering. Join student presentations, a guest speaker and an open discussion.' },
  { id: 3, title: 'Student Football Tournament', category: 'Sport', date: '2027-01-23T09:00:00', place: 'Campus Sports Field', price: 0, imageUrl: 'assets/football.png', description: 'Join a friendly student tournament, meet other teams and enjoy a morning of football. All skill levels are welcome.' },
  { id: 4, title: 'Web Development Bootcamp', category: 'Workshop', date: '2027-01-30T10:00:00', place: 'ESPRIT Campus, Lab B', price: 25, imageUrl: 'assets/web.png', description: 'Build a responsive web page using HTML, CSS and TypeScript in a hands-on workshop. Work together and share your final project.' },
  { id: 5, title: 'Innovation Hackathon', category: 'Competition', date: '2027-02-06T08:30:00', place: 'Innovation Center', price: 10, imageUrl: 'assets/hackathon.png', description: 'Team up to solve a real-world challenge, design a prototype and present your ideas to a panel of mentors.' },
  { id: 6, title: 'Student Networking Meetup', category: 'Meetup', date: '2027-02-12T17:00:00', place: 'Student Association Lounge', price: 0, imageUrl: 'assets/meetup.png', description: 'Meet students from different programs, exchange ideas and discover opportunities to collaborate on future projects.' },
];


