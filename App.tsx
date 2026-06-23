import * as React from 'react';
import './style.css';
import { Person, Countries } from './person';
import UserProvider from './userContextProvider';

export default function App() {
  return (
    <UserProvider>
      <Person
        name={'Pavan'}
        age={22}
        isMarried={false}
        country={Countries.India}
      />
      <Person
        name={'colin'}
        age={24}
        isMarried={true}
        country={Countries.America}
      />
    </UserProvider>
  );
}
