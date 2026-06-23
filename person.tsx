import React, { useState, useContext } from 'react';
import { UserContext } from './userContextProvider';

interface Props {
  name: string;
  age: number;
  isMarried: boolean;
  country: Countries;
}
export enum Countries{
   India = "India",
   France= "France",
   Brazil = "Brazil",
   America = "America"
}


export const Person = (props: Props) => {
  const [personBio, setPersonBio] = useState<string | null>(null);
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPersonBio(e.target.value);
  };
  const { addUser, deleteUser, updateUser, users } = useContext(UserContext);
  return (
    <div>
      <p>Name: {props.name}</p>
      <p>age: {props.age}</p>
      <p>This person: {props.isMarried ? 'Married' : 'Not Married'}</p>
      <p>person's bio: {!personBio ? 'No bio Available' : personBio}</p>
      <input
        type="text"
        onChange={(e) => {
          handleChange(e);
        }}
      />
    </div>
  );
};
