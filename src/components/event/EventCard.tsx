import React, { useState } from "react";
import styled from "styled-components";
import { Button, Card, Grid, message, Tag, theme, Tooltip } from "antd";
import { EventModel } from "./EventModel.ts";
import { parsePrettyTime } from "../../Utils/TimeUtils.ts";
import { FiEdit } from "react-icons/fi";
import { RiDeleteBinLine } from "react-icons/ri";
import { isUserAdmin } from "../../service/UserService.ts";
import { useApi } from "../../api/AxiosInstance.ts";
import EventDrawer from "./EventDrawer.tsx";
import EventPurchaseButton from "./EventPurchaseButton.tsx";

const Image = styled.img`
  height: 200px;
  object-fit: cover;
`;

const PriceTag = styled(Tag)`
  z-index: 1;
  font-size: 16px;
  box-shadow: ${({ token }) => token.Tag.boxShadow};
`;

export interface Props {
  eventModel: EventModel;
  onEventSave: (saved: EventModel) => void;
  onDelete: (id: number) => void;
}

export function checkFree(price: number) {
  return price === 0;
}

const { Meta } = Card;
const { useBreakpoint } = Grid;
const EventCard = ({ eventModel, onDelete, onEventSave }: Props) => {
  const isFree = checkFree(eventModel.price);
  const { token } = theme.useToken();
  const screens = useBreakpoint();
  const isPhone = !screens.sm;
  const cardWidth = isPhone ? "100%" : "400px";
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const api = useApi().api;

  function openDrawer() {
    setIsDrawerOpen(true);
  }

  function closeDrawer() {
    setIsDrawerOpen(false);
  }

  function getPurchaseButton() {
    return <EventPurchaseButton eventModel={eventModel} />;
  }

  const handleDeleteEvent = () => {
    api.delete(`event/delete/${eventModel.id}`).then((response) => {
      if (response.status === 200) {
        message.success("event deleted successfully");
        onDelete(eventModel.id);
        return;
      }
      message.warning("could not delete event!");
    });
  };
  const isImagePresent = eventModel.image !== null;
  const actions = isUserAdmin()
    ? [
        <Tooltip title={"Edit event"}>
          <Button onClick={() => openDrawer()} icon={<FiEdit />} />{" "}
        </Tooltip>,
        getPurchaseButton(),
        <Tooltip title={"Delete event"}>
          <Button onClick={handleDeleteEvent} icon={<RiDeleteBinLine />} />
        </Tooltip>,
      ]
    : [getPurchaseButton()];
  return (
    <>
      <Card style={{ width: cardWidth }} cover={isImagePresent && <Image src={eventModel.image} alt={"event image"} />} actions={actions}>
        <Meta
          title={
            <div
              style={{
                width: "100%",
                display: "flex",
                flexDirection: "row",
                alignItems: "flex-start",
                justifyContent: "space-between",
              }}
            >
              <p>{eventModel.title}</p>
              <PriceTag token={token} color={isFree ? "green" : "volcano"}>
                {isFree ? "Free" : `${eventModel.price} ` + `${eventModel.currency}`}
              </PriceTag>
            </div>
          }
          description={
            <div style={{ color: token.Card.textColor }}>
              <p>
                {parsePrettyTime(eventModel.startDateTime)} - {parsePrettyTime(eventModel.endDateTime)}
                <br /> {eventModel.eventAddress}
              </p>

              <p>{eventModel.description}</p>
            </div>
          }
        />
      </Card>
      {<EventDrawer isOpen={isDrawerOpen} onClose={closeDrawer} onEventCreated={onEventSave} eventModel={eventModel} />}
    </>
  );
};

export default EventCard;
