"use server";

import { ICheckOut } from "@/app/interface/address.interface";
import getMyToken from "@/utilities/getMyToken";

export async function onlinePayment(formValues: ICheckOut, cartId: string) {
  const token = await getMyToken();

  if (typeof token === "string" && token.trim() !== "") {
    const headers: Record<string, string> = {
      token: token,
      "content-type": "application/json",
    };

    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${process.env.NEXT_URL}`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({ shippingAddress: formValues }),
      }
    );

    if (!res.ok) {
      throw new Error(`Payment request failed: ${res.statusText}`);
    }

    const payload = await res.json();
    return payload;
  } else {
    throw new Error("No valid token found.");
  }
}
