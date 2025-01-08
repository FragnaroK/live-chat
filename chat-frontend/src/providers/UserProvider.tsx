import React, { createContext, ReactNode, useMemo } from 'react';
import { ChatUser } from '../types';
import useUserService from '../hooks/useUserService';
import useMountEffect from '../hooks/useMountEffect';

interface UserContextProps {
  user: ChatUser;
}

const UserContext = createContext<UserContextProps | undefined>(undefined);

const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user, fetchUser, createUser } = useUserService();

  const localStorageSpace = 'fcan_live_chat';

  async function newUser() {
    console.log('Creating new user');
    const username = prompt('Please enter your name');

    if (username) {
      const color = '#000000'.replace(/0/g, () => (~~(Math.random() * 16)).toString(16));
      const newUser = await createUser(username, color);

      if (newUser || user) {
        localStorage.setItem(localStorageSpace, JSON.stringify(newUser ?? user))
      } else { alert('Could not create user') }
    }
  }

  useMountEffect(() => {
    async function checkUser() {
      const storage = localStorage.getItem(localStorageSpace);
      try {
        if (storage && storage !== "null") {
          const { userId } = JSON.parse(storage);
          await fetchUser(userId);
        } else {
          newUser();
        }
      } catch (error) {
        console.error('Error fetching user:', error);
        newUser();
      }
    }

    checkUser();
  }, []);


  // expose the context value
  const value = useMemo(() => ({ user }), [user]);

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export { UserProvider, UserContext };