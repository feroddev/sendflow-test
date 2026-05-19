export type ClientRole = 'owner' | 'admin' | 'member';

export type Client = {
  id: string;
  name: string;
  createdBy: string;
  createdAt: Date;
};

export type ClientMember = {
  id: string;
  userId: string;
  clientId: string;
  clientName: string;
  role: ClientRole;
  createdAt: Date;
};

export type CreateClientInput = {
  name: string;
};
