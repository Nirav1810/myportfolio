"use client";

import { createContext, useContext } from "react";

const PreloaderContext = createContext(false);

export const PreloaderProvider = PreloaderContext.Provider;

export function usePreloaderReady() {
  return useContext(PreloaderContext);
}
