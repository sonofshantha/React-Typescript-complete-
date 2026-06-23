import React, { createContext, useState } from 'react';

export interface User {
  name: string;
  age: number;
  isMarried: Boolean;
}
const contextValues = {
  users: null,
  addUser: () => null,
  updateUser: () => null,
  deleteUser: () => null,
};
interface UserContextType {
  users: User[] | null;
  addUser: (user: User) => void;
  updateUser: (id: string) => void;
  deleteUser: (id: string) => void;
}
export const UserContext = createContext<UserContextType>(contextValues);

interface Props {
  children: React.ReactNode;
}

const UserProvider = (props: Props) => {
  const [users, setUsers] = useState<User[] | null>(null);
  const addUser = (user: User) => null;
  const updateUser = (id: string) => null;
  const deleteUser = (id: string) => null;
  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUser }}>
      {props.children}
    </UserContext.Provider>
  );
};
export default UserProvider;
