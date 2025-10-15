import { store } from "@/store/store";
import * as signalR from "@microsoft/signalr";

export const connection = new signalR.HubConnectionBuilder()
  .withUrl("https://apihub-official.duckdns.org/notifications", {
    accessTokenFactory: () => store.getState().auth.token ?? "",
  })
  .withAutomaticReconnect()
  .build();