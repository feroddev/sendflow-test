export type MessageStatus = 'scheduled' | 'sent';

export type MessageStatusFilter = 'all' | MessageStatus;

export type Message = {
  id: string;
  clientId: string;
  connectionId: string;
  contactIds: string[];
  content: string;
  status: MessageStatus;
  scheduledAt: Date | null;
  sentAt: Date | null;
  createdAt: Date;
  createdBy: string;
};

export type CreateMessageInput = {
  contactIds: string[];
  content: string;
  scheduledAt?: Date | null;
};

export type UpdateMessageInput = {
  contactIds?: string[];
  content?: string;
  scheduledAt?: Date | null;
};
