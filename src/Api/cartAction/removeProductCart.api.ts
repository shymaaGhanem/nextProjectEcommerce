"use server";

import getMyToken from "@/utilities/getMyToken";

export async function RemoveProductCart(id: string) {
  const token = await getMyToken();

  if (typeof token === "string" && token.trim() !== "") {
    const headers: Record<string, string> = {
      token: token,
      "content-type": "application/json",
    };

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
      method: "DELETE",
      headers,
    });

    if (!res.ok) {
      throw new Error(`Failed to remove product from cart: ${res.statusText}`);
    }

    const data = await res.json();
    return data;
  } else {
    throw new Error("No valid token found.");
  }
}
