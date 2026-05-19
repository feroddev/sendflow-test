export type Connection = {
  id: string;
  clientId: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateConnectionInput = {
  name: string;
  description?: string;
};
