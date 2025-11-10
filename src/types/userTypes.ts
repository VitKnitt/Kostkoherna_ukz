/* eslint-disable prettier/prettier */
export type NewPasswordPageProps = {
  params: Promise<{ token: string }>;
};

export type EditableFieldType = {
  name: keyof ProfileType;
  label: string;
  type: string;
  placeholder?: string;
  pattern?: string;
};

export type ProfileType = {
  userName: string;
  email: string;
  firstName: string;
  secondName: string;
  phoneNumber: string;
  street: string;
  houseNumber: string;
  town: string;
  zipCode: string;
};