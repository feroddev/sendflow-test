export type Connection = {
  id: string;
  clientId: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateConnectionInput = {
  name: string;
};

export type UpdateConnectionInput = CreateConnectionInput;
