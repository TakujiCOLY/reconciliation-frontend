import { Injectable } from "@angular/core";

@Injectable({
  providedIn:'root'
})
export class TokenRefreshService {

  private refreshing = false;

  isRefreshing() {
      return this.refreshing;
  }

  setRefreshing(value:boolean) {
      this.refreshing = value;
  }
}