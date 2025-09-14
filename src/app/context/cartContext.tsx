"use client";
import { getLoggedUserCart } from "@/Api/cartAction/getLoggedUserCart.api";
import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from "react";

// ✅ 1. Define the context type
interface CartContextType {
  dataDetails: number | null;
  setDetails: React.Dispatch<React.SetStateAction<number | null>>;
}

// ✅ 2. Create the context with initial value `null` and correct type
export const CartItemContext = createContext<CartContextType | null>(null);

// ✅ 3. Provider Component
export function CartContextProvider({ children }: { children: React.ReactNode }) {
  const [dataDetails, setDetails] = useState<number | null>(null);

  async function getDetails() {
    const res = await getLoggedUserCart();
    setDetails(res.numOfCartItems);
  }

  useEffect(() => {
    getDetails();
  }, []);

  return (
    <CartItemContext.Provider value={{ dataDetails, setDetails }}>
      {children}
</CartItemContext.Provider>
  );
}
