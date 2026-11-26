// src/contexts/UserContextStore.js

class UserContextStore {
  token = null;

  setToken(token) {
    this.token = token;
  }

  getToken() {
    return this.token;
  }

  clear() {
    this.token = null;
  }
}

export const userContextStore = new UserContextStore();
