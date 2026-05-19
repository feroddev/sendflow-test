export type BroadcastStatus = 'draft' | 'scheduled' | 'sent' | 'failed';

export type Broadcast = {
  id: string;
  title: string;
  message: string;
  status: BroadcastStatus;
  createdAt: Date;
  scheduledAt?: Date;
  createdBy: string;
};

export type CreateBroadcastInput = Omit<
  Broadcast,
  'id' | 'createdAt' | 'status' | 'createdBy'
>;
