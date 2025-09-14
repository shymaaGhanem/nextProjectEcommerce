"use server";

import getMyToken from "@/utilities/getMyToken";

export async function AddToCart(id: string) {
  const token = await getMyToken(); // should return a string

  const payload = {
    productId: id,
  };

  if (typeof token === "string" && token.trim() !== "") {
    const headers: Record<string, string> = {
      token: token,
      "content-type": "application/json",
    };

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
      method: "POST",
      headers: headers,
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    return data;
  } else {
    throw new Error("No valid token found.");
  }
}
