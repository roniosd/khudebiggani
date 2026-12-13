"use client";

import { store } from "@/store/store";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";

const queryClient = new QueryClient();

// NOTE: deliberately no <PersistGate>. PersistGate renders its `loading` prop
// (default: null) until redux-persist has rehydrated from localStorage, which
// can only happen in the browser -- so wrapping the app in it meant every
// server-rendered page shipped a skeleton instead of its content, and crawlers
// saw no text. Rehydration still happens: store.js calls persistStore() at
// module load on the client, which dispatches REHYDRATE as a normal update.
// Server and first client render both use the non-persisted initial state, so
// hydration matches; persisted cart/wishlist/auth values appear a tick later.
export default function GlobalProvider({ children }) {
  return (
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        {children}
        <ToastContainer
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          pauseOnFocusLoss
          draggable
          pauseOnHover
          style={{ top: "5rem" }}
        />
      </Provider>
    </QueryClientProvider>
  );
}
