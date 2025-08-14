import React, { useContext, useState } from "react";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { Button, message, Card, Spin, Typography, Form, Flex } from "antd";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartProvider.tsx";
import { useApi } from "../../api/AxiosInstance.ts";

const { Title, Text } = Typography;

interface PaymentConfirmationItem {
  id: string;
  name: string;
  productType: string; // Ensure it matches your `ProductType` enum in Java
}

interface PaymentConfirmationRequest {
  paymentIntentId: string;
  items: PaymentConfirmationItem[];
}

interface Props {
  amount;
  paymentIntentId;
}

const CheckoutForm = ({ amount, paymentIntentId }: Props) => {
  const stripe = useStripe();
  const navigate = useNavigate();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const api = useApi().api;
  const { cartItems, setCartItems } = useContext(CartContext);
  const onFinish = async () => {
    if (!stripe || !elements) {
      message.warning("Stripe has not loaded yet. Please wait.");
      return;
    }

    setIsProcessing(true);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        redirect: "if_required",
      });

      if (error) {
        if (error.type === "card_error" || error.type === "validation_error") {
          message.error(error.message);
        } else {
          console.log(elements);
          message.error("An unexpected error occurred.");
        }
      } else {
        const mappedItems: PaymentConfirmationItem[] = cartItems.map((item) => ({
          id: item.id,
          name: item.title, //
          productType: "EVENT",
        }));
        console.log(paymentIntentId);
        const body: PaymentConfirmationRequest = {
          paymentIntentId: paymentIntentId,
          items: mappedItems,
        };
        await api.post("/payment/confirmation", body);
        setCartItems([]);
        navigate("/payment-completion");
        message.success("Payment successful! you will receive confirmation email.");
      }
    } catch (err) {
      console.error(err);
      message.error("Something went wrong. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Card
      title={
        <Flex vertical justify={"space-between"} align={"center"}>
          <Title type={"secondary"} level={3}>
            Complete Your Payment
          </Title>
          <Text>Total of {amount} Kč</Text>
        </Flex>
      }
      bordered={false}
    >
      {/* Ant Design Form */}
      <Form
        id="payment-form"
        layout="vertical" // or "horizontal" depending on your design preference
        onFinish={onFinish}
      >
        {/* Stripe PaymentElement */}
        <Form.Item label="Payment Details">
          <PaymentElement id="payment-element" />
        </Form.Item>

        {/* Payment Button */}
        <Form.Item>
          <Button
            type="primary"
            size="large"
            block
            htmlType="submit"
            loading={isProcessing} // Show spinner when processing
            disabled={isProcessing || !stripe || !elements}
          >
            {isProcessing ? <Spin /> : "Pay now"}
          </Button>
        </Form.Item>

        <Text type="secondary" style={{ display: "block", marginTop: "20px" }}>
          Your payment details are secure and encrypted.
        </Text>
      </Form>
    </Card>
  );
};

export default CheckoutForm;
