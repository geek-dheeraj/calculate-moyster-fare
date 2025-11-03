import { Journey } from "@/types";

export const noJourney: Journey[] = [];

export const sameDayJourney: Journey[] = [
  { datetime: new Date("2025-10-27T10:20:00"), fromZone: 2, toZone: 1 },
  { datetime: new Date("2025-10-27T10:45:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-27T16:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-27T18:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-27T19:00:00"), fromZone: 1, toZone: 2 },
];

export const oneWeekJourney: Journey[] = [
  { datetime: new Date("2025-10-28T10:20:00"), fromZone: 2, toZone: 1 },
  { datetime: new Date("2025-10-28T10:45:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-28T16:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-28T18:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-28T19:00:00"), fromZone: 1, toZone: 2 },

  { datetime: new Date("2025-10-29T10:20:00"), fromZone: 2, toZone: 1 },
  { datetime: new Date("2025-10-29T10:45:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-29T16:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-29T18:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-29T19:00:00"), fromZone: 1, toZone: 2 },

  { datetime: new Date("2025-10-30T10:20:00"), fromZone: 2, toZone: 1 },
  { datetime: new Date("2025-10-30T10:45:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-30T16:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-30T18:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-30T19:00:00"), fromZone: 1, toZone: 1 },

  { datetime: new Date("2025-10-31T10:20:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-31T10:45:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-10-31T19:15:00"), fromZone: 2, toZone: 2 },

  { datetime: new Date("2025-11-01T11:20:00"), fromZone: 2, toZone: 2 },
  { datetime: new Date("2025-11-01T11:45:00"), fromZone: 2, toZone: 2 },

  { datetime: new Date("2025-11-02T11:20:00"), fromZone: 2, toZone: 2 },

  { datetime: new Date("2025-11-03T10:20:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-11-03T10:45:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-11-03T16:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-11-03T18:15:00"), fromZone: 1, toZone: 1 },
  { datetime: new Date("2025-11-03T19:00:00"), fromZone: 1, toZone: 1 },
];
