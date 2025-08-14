import React, { useState } from "react";
import { List } from "antd";
import { pollData } from "../../service/PollingService.ts";
import EventCard from "./EventCard.tsx";
import EventAdminButton from "./EventAdminButton.tsx";
import { isUserAdmin } from "../../service/UserService.ts";
import { EventModel } from "./EventModel.ts";
import EventDrawer from "./EventDrawer.tsx";

const PollingEvent = () => {
  const [page, setPage] = useState(0);
  const { loading, data, isLast, setData } = pollData(page, "/open/event/list");

  function addToData(event: EventModel) {
    setData((prevState) => {
      const newData = [...prevState];
      newData.push(event);
      return newData;
    });
  }

  function handleEventSave(saved: EventModel) {
    setData((prevState) => {
      const eventExists = prevState.some((event) => event.id === saved.id);

      if (eventExists) {
        // If event exists, update the event in the array
        return prevState.map((event) => (event.id === saved.id ? { ...event, ...saved } : event));
      } else {
        // If event doesn't exist, add it to the array
        return [...prevState, saved];
      }
    });
  }

  function handleEventDelete(id: number) {
    setData((prevState) => prevState.filter((event) => event.id !== id));
  }

  const handleScroll = (e) => {
    const element = e.target;
    const bottom = Math.abs(element.scrollHeight - (element.scrollTop + element.clientHeight)) <= 1;
    if (bottom) {
      if (!isLast) {
        setPage(page + 1);
      }
    }
  };
  return (
    <div style={{ height: "100vh", overflow: "auto" }} onScroll={handleScroll}>
      <List
        grid={{
          gutter: 0,
          xs: 1,
          sm: 1,
          md: 2,
          lg: 2,
          xl: 2,
          xxl: 3,
        }}
        // pagination={{ position: "top", align: "center" }}
        loading={loading ? { size: "large" } : loading}
        dataSource={data}
        itemLayout={"vertical"}
        renderItem={(event) => {
          return (
            <List.Item>
              <EventCard eventModel={event} onDelete={handleEventDelete} onEventSave={handleEventSave} />
            </List.Item>
          );
        }}
      />
      {isUserAdmin() && <EventAdminButton handleEventCreated={addToData} />}
    </div>
  );
};

export default PollingEvent;
