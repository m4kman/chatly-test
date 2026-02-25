import { HTTPClient } from '@repo/libs/http-client';

export class ChatbaseClient extends HTTPClient {
  private token: string;

  constructor({ baseUrl, token }: { baseUrl: string; token: string }) {
    super({
      baseURL: baseUrl,
      defaultHeadersGenerator: () => this.getChatbaseClientHeaders(),
    });
    this.token = token;
  }

  private getChatbaseClientHeaders() {
    const headers: Record<string, string> = {};

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }

    return headers;
  }

  public updateToken(newToken: string) {
    this.token = newToken;
  }
}
