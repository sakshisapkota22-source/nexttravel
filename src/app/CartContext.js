"use client"
import React, { createContext, useReducer } from "react";

export const CartContext = createContext();

const initialState = {
  cart: []
};

function reducer(state, action) {
  switch(action.type){
    case "ADD_ITEM":
      const existing = state.cart.find(i=>i.id === action.payload.id);
      if(existing){
        return {
          ...state,
          cart: state.cart.map(i=>i.id===action.payload.id ? {...i, qty: i.qty+1} : i)
        }
      } else {
        return {...state, cart: [...state.cart, {...action.payload, qty:1}]}
      }
    case "INCREASE_QTY":
      return {...state, cart: state.cart.map(i=>i.id===action.payload ? {...i, qty:i.qty+1} : i)}
    case "DECREASE_QTY":
      return {...state, cart: state.cart.map(i=>i.id===action.payload ? {...i, qty: i.qty>1 ? i.qty-1:1} : i)}
    case "REMOVE_ITEM":
      return {...state, cart: state.cart.filter(i=>i.id!==action.payload)}
    case "CLEAR_CART":
      return {...state, cart: []}
    default: return state;
  }
}

export default function CartProvider({children}){
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <CartContext.Provider value={{state, dispatch}}>
      {children}
    </CartContext.Provider>
  )
}