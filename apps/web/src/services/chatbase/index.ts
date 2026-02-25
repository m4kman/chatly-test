import type {
  AddChatbaseContactResponse,
  ChatbaseContactData,
  GetChatbaseContactResponse,
  ListChatbaseContactsResponse,
} from '@repo/types/chatbase';
import { clientEnv } from '@repo/env/client';
import { serverEnv } from '@repo/env/server';

import { ChatbaseClient } from '@/libs/api-clients/chatbase-client';

class ChatbaseService {
  private chatbaseClient: ChatbaseClient;

  constructor({ baseUrl, token }: { baseUrl: string; token: string }) {
    this.chatbaseClient = new ChatbaseClient({ baseUrl, token });
  }

  public updateToken(newToken: string) {
    this.chatbaseClient.updateToken(newToken);
  }

  public getChatbaseContact({
    chatbotId,
    contactId,
  }: {
    chatbotId: string;
    contactId: string;
  }) {
    return this.chatbaseClient.get<GetChatbaseContactResponse>(
      `/chatbots/${chatbotId}/contacts/${contactId}`
    );
  }

  public addChatbaseContact({
    chatbotId,
    contactData,
  }: {
    chatbotId: string;
    contactData: ChatbaseContactData[];
  }) {
    return this.chatbaseClient.post<AddChatbaseContactResponse>(
      `/chatbots/${chatbotId}/contacts`,
      {
        body: JSON.stringify({ users: contactData }),
      }
    );
  }

  public updateContact({
    chatbotId,
    contactId,
    contactData,
  }: {
    chatbotId: string;
    contactId: string;
    contactData: ChatbaseContactData;
  }) {
    return this.chatbaseClient.patch<AddChatbaseContactResponse>(
      `/chatbots/${chatbotId}/contacts/${contactId}`,
      {
        body: JSON.stringify({ data: contactData }),
      }
    );
  }

  public deleteContact({
    chatbotId,
    contactId,
  }: {
    chatbotId: string;
    contactId: string;
  }) {
    return this.chatbaseClient.delete(
      `/chatbots/${chatbotId}/contacts/${contactId}`
    );
  }

  public listContacts({
    chatbotId,
    page = 1,
    perPage = 100,
  }: {
    chatbotId: string;
    page?: number;
    perPage?: number;
  }) {
    const params = new URLSearchParams({
      page: page.toString(),
      per_page: perPage.toString(),
    });

    return this.chatbaseClient.get<ListChatbaseContactsResponse>(
      `/chatbots/${chatbotId}/contacts?${params.toString()}`
    );
  }
}

export const chatbaseServices = new ChatbaseService({
  baseUrl: clientEnv.NEXT_PUBLIC_CHATBASE_API_URL,
  token: serverEnv.CHATBASE_API_KEY,
});
