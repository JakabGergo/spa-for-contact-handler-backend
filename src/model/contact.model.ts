// use at getAllContacts
export type BasicContact = {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
};

// use at getContactById
export type ExtendedContact = BasicContact & {
  birthdate: string;
  address: string;
  userId: number | null;
  username: string;
};

// use at update and create contacts
export type CreateContact = {
  name: string;
  email: string;
  phoneNumber: string;
  birthdate: string;
  address: string;
};
