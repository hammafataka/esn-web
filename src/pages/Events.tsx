import React from "react";
import EventTimeline from "../components/EventTimeline.tsx";
import { Button, message } from "antd";
import { useApi } from "../api/AxiosInstance.ts";

export interface Event {
  id: number;
  title: string;
  description: string;
  picture: string;
  eventType: "PUBLIC" | "PRIVATE";
  visibility: boolean;
  dateTime: Date;
  createdTime: Date;
  eventAddress: string;
}

const events: Event[] = [
  {
    id: 1,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-07-25T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },
  {
    id: 2,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-08-13T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },
  {
    id: 3,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-12-31T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },
  {
    id: 4,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-12-31T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },
  {
    id: 5,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-12-31T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },
  {
    id: 6,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-12-31T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },
  {
    id: 7,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-12-31T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },
  {
    id: 8,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-12-31T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },

  {
    id: 9,
    title: "Company Year-End Party",
    eventType: "PUBLIC",
    visibility: true,
    description: "Join us for a festive celebration to mark the end of the year. There will be food, music, and fun activities for everyone.",
    picture: "https://example.com/images/year-end-party.jpg",
    dateTime: new Date("2024-12-31T19:00:00.000Z"),
    createdTime: new Date("2024-08-18T01:53:56.603005"),
    eventAddress: "1234 Event Venue Street, City, State, ZIP",
  },
];

const Events: React.FC = () => {
  const { api } = useApi();

  function handleClick() {
    api
      .get("/user/handshake")
      .then((response) => alert(response.data))
      .catch((error) => {
        console.error(error);
        message.info(error);
      });
  }

  return (
    <>
      <EventTimeline events={events}></EventTimeline>
      <Button title={"click me"} onClick={handleClick}>
        Click me
      </Button>
    </>
  );
};

export default Events;
