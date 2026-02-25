export interface ChatMockupChatProps {
  id: string;
  isSystem: boolean;
  message: React.ReactNode;
  icon?: string;
  file?: {
    name: string;
    extension: string;
    icon: string;
  };
}

export interface ChatMockupProps {
  index: number;
  title: string;
  description: string;
  chat: ChatMockupChatProps[];
}
