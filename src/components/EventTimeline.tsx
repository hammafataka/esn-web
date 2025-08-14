import React from "react";
import { Event } from "../pages/Events.tsx";
import { Card, Timeline } from "antd";
import styled from "styled-components";

interface Props {
  events: Event[];
}

const EventTimeline = ({ events }: Props) => {
  return (
    <Timeline mode={"alternate"} pending={<p>We will have more events</p>}>
      {events.map((event) => (
        <Timeline.Item>
          {
            <>
              <p>{event.title}</p>
              <p>{event.eventAddress}</p>
              <p>{event.eventType}</p>
              {/*<p>{event.dateTime}</p>*/}
            </>
          }
        </Timeline.Item>
      ))}
    </Timeline>
  );
};

export default EventTimeline;
