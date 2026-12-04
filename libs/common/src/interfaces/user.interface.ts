export interface IUSER {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IAuthUser extends Pick<IUSER, 'id' | 'email'> {
  roles: string[];
}
