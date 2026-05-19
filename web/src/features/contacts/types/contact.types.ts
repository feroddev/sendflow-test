export type Contact = {
  id: string;
  clientId: string;
  connectionId: string;
  name: string;
  phone?: string;
  email?: string;
  createdAt: Date;
  updatedAt: Date;
};

export type CreateContactInput = {
  name: string;
  phone?: string;
  email?: string;
};
