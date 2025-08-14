import { useEffect, useState } from "react";

import { Elements } from "@stripe/react-stripe-js";
import CheckoutForm from "./CheckoutForm";
import { loadStripe } from "@stripe/stripe-js";
import { useApi } from "../../api/AxiosInstance.ts";
import { Spin } from "antd";

interface PaymentIntentResponse {
  clientSecret;
  paymentId;
}

interface Props {
  amount;
}

function Payment({ amount }: Props) {
  const [stripePromise, setStripePromise] = useState(null);
  const [paymentIntentResponse, setPaymentIntentResponse] = useState<PaymentIntentResponse>(null);
  const api = useApi().api;

  useEffect(() => {
    const promise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
    setStripePromise(() => promise);
  }, []);

  useEffect(() => {
    // Fetch client secret from the backend on mount
    const body = {
      amount: amount,
      currency: "CZK",
    };
    const createPaymentIntent = async () => {
      try {
        const response = await api.post<{ clientSecret: string }>(`/open/payment/payment-intent`, body);
        setPaymentIntentResponse(response.data);
      } catch (error) {
        console.error("Failed to create payment intent", error);
      }
    };

    createPaymentIntent();
  }, []);
  const isReady = paymentIntentResponse && stripePromise;
  return (
    <div
      style={{
        width: "100%", // Full width to match the modal
        height: "100%", // Full height to match the modal
        display: "flex", // Flexbox to align content
        justifyContent: "center", // Center horizontally
        alignItems: "center", // Center vertically
      }}
    >
      {isReady ? (
        <Elements stripe={stripePromise} options={{ clientSecret: paymentIntentResponse.clientSecret }}>
          <CheckoutForm amount={amount} paymentIntentId={paymentIntentResponse.paymentId} />
        </Elements>
      ) : (
        <Spin size={"large"} />
      )}
    </div>
  );
}

export default Payment;
