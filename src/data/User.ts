export interface Currency {
  code: string;
  symbol: string;
}

export interface UserModel {
  email: string;
  firstname: string;
  lastname: string;
  phone: string;
  faculty: string;
  role: string;
  gender: string;
  nationality: string;
  password: string;
  dateOfBirth: Date;
  profilePic: string;
  emailVerified: boolean;
  currency: Currency;
}

export const DefaultCurrency = { code: "CZK", symbol: "Kč" };
export const DefaultEmptyUser: UserModel = {
  email: "",
  firstname: "",
  lastname: "",
  phone: "",
  faculty: "",
  role: "",
  gender: "",
  nationality: "",
  password: "",
  dateOfBirth: new Date(),
  profilePic: "",
  emailVerified: false,
  currency: DefaultCurrency,
};
