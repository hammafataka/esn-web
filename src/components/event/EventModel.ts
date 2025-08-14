import { CartItem } from "../cart/CartItem.ts";

export enum EventType {
  PRIVATE = "PRIVATE",
  PUBLIC = "PUBLIC",
}

export interface EventModel {
  id: number;
  title: string;
  eventType: EventType;
  description: string;
  startDateTime: Date; // LocalDateTime in Java can be represented as Date in TypeScript
  endDateTime: Date; // LocalDateTime in Java can be represented as Date in TypeScript
  createdTime: Date; // Same as above
  eventAddress: string;
  attendees: number; // List of EventAttendee
  image: string | null; // Optional or nullable field
  price: number;
  currency: string;
}
