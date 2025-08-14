import React, { useContext, useEffect, useState } from "react";
import { Button, Col, Divider, Flex, Image, List, Modal, Row, theme, Typography } from "antd";
import { FiMinus, FiPlus } from "react-icons/fi";
import Payment from "./Payment.tsx";
import { CartContext } from "../../context/CartProvider.tsx";
import { decrementItemCount, incrementItemCount } from "./CartService.ts";

const { Title, Text } = Typography;

const Cart = () => {
  const { cartItems } = useContext(CartContext);
  const [total, setTotal] = useState();
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const totalPrice = cartItems.reduce((total, item) => total + item.price * item.count, 0);
    setTotal(totalPrice);
  }, [cartItems]);
  const { token } = theme.useToken();

  return (
    <Flex
      justify={"space-between"}
      vertical
      style={{
        height: "100vh",
        width: "100%",
      }}
    >
      <List
        style={{
          overflow: "auto",
          height: "100%",
        }}
        itemLayout="vertical"
        size="large"
        dataSource={cartItems}
        renderItem={(item) => (
          <List.Item style={{ margin: "0", padding: "20px", overflowX: "hidden" }} key={item.id}>
            <Row gutter={[16, 16]} align="middle">
              {/* Content Column */}
              <Col xs={24} sm={16} md={18}>
                <List.Item.Meta
                  style={{ boxShadow: "black", borderRadius: "10px" }}
                  title={<Title type={"secondary"}>{item.title}</Title>}
                  description={
                    <>
                      <Text>Desc: {item.description}</Text>
                      {item.content && item.content}
                      <br />
                      <Text>Price: {item.price} Kč</Text>
                    </>
                  }
                />
              </Col>

              {/* Image Column */}
              <Col xs={24} sm={8} md={6}>
                <div style={{ width: "15vh", height: "15vh", overflow: "hidden" }}>
                  <Image width="100%" height="100%" alt="image" src={item.image} style={{ objectFit: "cover" }} />
                </div>
              </Col>
            </Row>
            <Button icon={<FiPlus />} key="list-vertical-plus" token={token} onClick={() => incrementItemCount(item)} />,
            <Button icon={<FiMinus />} key="list-vertical-minus" token={token} onClick={() => decrementItemCount(item)} />,
            <Divider />
          </List.Item>
        )}
      />
      <Flex vertical align={"center"} justify={"end"}>
        <Button disabled={total < 1} onClick={() => setIsModalOpen(true)}>
          Checkout
        </Button>
        <br />
        <Text>Total is {total} Kč</Text>
      </Flex>
      <p></p>
      <Modal
        closeIcon={null}
        open={isModalOpen}
        footer={null}
        onCancel={() => setIsModalOpen(false)}
        width={400} // Set the modal width
        style={{
          padding: 0, // Remove extra padding if needed
          height: "auto", // Ensure the height auto adjusts to content
          display: "flex", // Flexbox to center content (optional)
          justifyContent: "center", // Center horizontally (optional)
          alignItems: "center", // Center vertically (optional)
          objectFit: "cover",
        }}
      >
        {/*lazy init of payment*/}
        {isModalOpen && <Payment amount={total} style={{ width: "100%", height: "100%" }} />}
      </Modal>
    </Flex>
  );
};

export default Cart;
