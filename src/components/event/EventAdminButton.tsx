import React, { useState } from "react";
import { FloatButton } from "antd";
import { AiOutlinePlus } from "react-icons/ai";
import { CgMoreO } from "react-icons/cg";
import EventDrawer from "./EventDrawer.tsx";
import { EventModel } from "./EventModel.ts";

export interface Props {
  handleEventCreated: (event: EventModel) => void;
}

const EventAdminButton = ({ handleEventCreated }: Props) => {
  const [open, setOpen] = useState(false);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  return (
    <>
      <FloatButton.Group open={open} onClick={() => setOpen(!open)} trigger="click" style={{ insetInlineEnd: 50, insetBlockEnd: 80 }} icon={<CgMoreO />}>
        <FloatButton tooltip={"add event"} onClick={() => setIsCreateOpen(true)} icon={<AiOutlinePlus />} />
      </FloatButton.Group>
      <EventDrawer onEventCreated={handleEventCreated} isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} />
    </>
  );
};

export default EventAdminButton;
