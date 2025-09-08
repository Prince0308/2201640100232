import { configureStore } from "@reduxjs/toolkit";
import linksReducer from "../features/links/linksSlice";
import logsReducer from "../features/logs/logsSlice";
import loggingMiddleware from "./loggingMiddleware";

function saveToLocalStorage(state) {
  try {
    localStorage.setItem("url_shortener_state_v1", JSON.stringify(state));
  } catch (err) {
    console.error("Error saving state:", err);
  }
}

function loadFromLocalStorage() {
  try {
    const data = localStorage.getItem("url_shortener_state_v1");
    if (data === null) return undefined;
    return JSON.parse(data);
  } catch (err) {
    console.error("Error loading state:", err);
    return undefined;
  }
}

const preloadedState = loadFromLocalStorage();

const store = configureStore({
  reducer: {
    links: linksReducer,
    logs: logsReducer,
  },
  preloadedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggingMiddleware),
});

store.subscribe(() => saveToLocalStorage(store.getState()));

export default store;
