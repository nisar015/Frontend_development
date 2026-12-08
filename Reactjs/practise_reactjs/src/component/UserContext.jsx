import { createContext } from "react";

const usercontext=createContext();
export const ContextProvider=usercontext.Provider()
export const ContextConsumer=usercontext.Consumer()