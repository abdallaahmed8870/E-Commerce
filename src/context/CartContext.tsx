"use client";
import GetCartUser from "@/CartAction/GetCartUser.Action";
import { createContext, useEffect, useState, ReactNode } from "react";


type CartContextType = {
  numberOfCartItem: number; 
  setnumberOfCartItem: React.Dispatch<React.SetStateAction<number>>;
};


export const CartContext = createContext<CartContextType | undefined>(undefined);


type CartContextProviderProps = {
  children: ReactNode;
};

export default function CartContextProvider({ children }: CartContextProviderProps) {
  const [numberOfCartItem, setnumberOfCartItem] = useState<number>(0);

  async function getUserCart() {
    try {
      const res = await GetCartUser();
      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((product: { count: number }) => {
          sum += product.count;
        });
        setnumberOfCartItem(sum);
      }
    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setnumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}