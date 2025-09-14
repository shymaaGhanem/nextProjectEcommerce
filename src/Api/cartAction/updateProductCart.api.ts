"use server";
import getMyToken from "@/utilities/getMyToken";

export async function UpdateProductCart(id: string, countNumber: number) {
  const token = await getMyToken();
  const payload = { count: countNumber };

  if (typeof token === "string" && token.trim() !== "") {
    const headers: Record<string, string> = {
      token: token,
      "content-type": "application/json",
    };

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${id}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error(`Failed to update product in cart: ${res.statusText}`);
    }

    const data = await res.json();
    return data;
  } else {
    throw new Error("No valid token found.");
  }
}
