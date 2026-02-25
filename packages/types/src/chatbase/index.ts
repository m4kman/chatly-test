import type { User } from '../user';

export interface SupportWidgetProps {
  requirePremium?: boolean;
  alignment?: 'left' | 'right';
  userIdHash?: string;
}

export interface IndividualWidgetProps {
  hideWidget: boolean;
  alignment: SupportWidgetProps['alignment'];
  isLaptop: boolean;
  user?: User | null;
  userIdHash?: string;
}

export const SUPPORT_WIDGET_DEFAULT_PROPS: Required<SupportWidgetProps> = {
  requirePremium: false,
  alignment: 'right',
  userIdHash: '',
};

interface ChatbaseResponseData {
  id: string;
  external_id: string;
  name: string;
  email: string;
  phonenumber: string;
  stripe_accounts: {
    label: string;
    stripe_id: string;
  }[];
  custom_attributes: {
    age: number;
    location: string;
  };
  created_at: number;
  updated_at: number;
}

export interface GetChatbaseContactResponse {
  message: string;
  data: Omit<ChatbaseResponseData, 'stripe_accounts'>;
}

export interface AddChatbaseContactResponse {
  message: string;
  data: ChatbaseResponseData[];
}

export interface UpdateChatbaseContactResponse {
  message: string;
  data: Omit<ChatbaseResponseData, 'stripe_accounts'>;
}

export interface ListChatbaseContactsResponse {
  message: string;
  data: ChatbaseResponseData[];
  total: number;
  pages: {
    current: number;
    total: number;
  };
}

export interface ChatbaseContactData {
  external_id: string;
  name: string;
  email: string;
  phonenumber?: string;
  stripe_accounts?: {
    label: string;
    stripe_email: string;
    stripe_id: string;
  }[];
  customAttributes?: Record<string, unknown>;
}
