import React, { useContext, useState } from "react";
import { Button, Col, Divider, Image, message, Modal, Popover, Row, theme, Typography } from "antd";
import { LoggedInContext } from "../../context/LoggedInProvider.tsx";
import { checkFree } from "./EventCard.tsx";
import { EventModel } from "./EventModel.ts";
import { CartContext } from "../../context/CartProvider.tsx";
import { CartItem } from "../cart/CartItem.ts";

interface Props {
  eventModel: EventModel;
}

const { Title, Text } = Typography;

const EventPurchaseButton: React.FC<Props> = ({ eventModel }) => {
  const { title, description, image, startDateTime, eventAddress, price, eventType, attendees } = eventModel;
  const { isLoggedIn } = useContext(LoggedInContext);
  const isFree = checkFree(price);
  const { token } = theme.useToken();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { setCartItems } = useContext(CartContext);

  function addEventToCart(event: EventModel) {
    const cartItem = new CartItem(event.id, event.image, event.title, event.description, event.price, 1, event.currency, null);
    setCartItems((prevItems) => [...prevItems, cartItem]);
    message.success("Event added to cart!");
    setIsModalOpen(false);
  }

  const showConfirm = () => {
    setIsModalOpen(true);
  };
  const textStyle = { color: token.Modal.colorText };
  const EventModal = (
    <Modal closeIcon={null} open={isModalOpen} footer={null} onCancel={() => setIsModalOpen(false)}>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Title style={textStyle} level={4}>
            {title}
          </Title>
        </Col>
        {image && (
          <Col span={24}>
            <Image src={image} alt={title} />
          </Col>
        )}
        <Col span={24}>
          <Text style={textStyle}>{description}</Text>
        </Col>

        <Divider />

        <Col span={12}>
          <Text style={textStyle} strong>
            Date:{" "}
          </Text>
          <Text style={textStyle}>{new Date(startDateTime).toLocaleDateString()}</Text>
        </Col>
        <Col span={12}>
          <Text style={textStyle} strong>
            Time:{" "}
          </Text>
          <Text style={textStyle}>{new Date(startDateTime).toLocaleTimeString()}</Text>
        </Col>
        <Col span={24}>
          <Text style={textStyle} strong>
            Location:{" "}
          </Text>
          <Text style={textStyle}>{eventAddress}</Text>
        </Col>
        <Col span={12}>
          <Text style={textStyle} strong>
            Attendees:{" "}
          </Text>
          <Text style={textStyle}>{attendees}</Text>
        </Col>
        <Col span={12}>
          <Text style={textStyle} strong>
            Price:{" "}
          </Text>
          <Text style={textStyle}>${price}</Text>
        </Col>
      </Row>
      <Divider />
      <Row gutter={[16, 16]}>
        <Col offset={2} span={12}>
          <Button key="cancel" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
        </Col>

        <Col span={10}>
          <Button
            key="add"
            type="primary"
            onClick={() => {
              addEventToCart(eventModel);
              message.success("Event added to cart!");
            }}
          >
            Add to Cart
          </Button>
        </Col>
      </Row>
    </Modal>
  );
  if (eventType === "PRIVATE" && !isLoggedIn) {
    return (
      <>
        <Popover title={"Sign in"} content={"You need to be signed in to buy this event"}>
          <Button onClick={showConfirm} disabled={eventType === "PRIVATE" && !isLoggedIn} type={"primary"}>
            {isFree ? "Register now" : "Buy Tickets"}
          </Button>
        </Popover>
        {EventModal}
      </>
    );
  }
  return (
    <>
      <Button onClick={showConfirm} type={"primary"}>
        {isFree ? "Register now" : "Buy Tickets"}
      </Button>
      {EventModal}
    </>
  );
};

export default EventPurchaseButton;
