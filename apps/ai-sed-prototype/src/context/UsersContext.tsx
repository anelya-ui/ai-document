import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { users as initialUsers } from '../data/users';

// Extended user type with editable fields
export interface User {
  id: number;
  name: string;
  initials: string;
  position: string;
  department: string;
  role: string;
  email: string;
  phone: string;
  status: string;
  isOnline: boolean;
  avatarColor: string;
  lastSeen: string;
  dateCreated: string;
  metrics: {
    created: number;
    approved: number;
    overdue: number;
  };
  // Additional editable fields
  firstName?: string;
  lastName?: string;
  middleName?: string;
  birthDate?: string;
  additionalPhone?: string;
  telegram?: string;
  supervisor?: string;
  startDate?: string;
  employeeId?: string;
  about?: string;
  address?: string;
  passportNumber?: string;
}

interface UsersContextType {
  users: User[];
  updateUser: (id: number, data: Partial<User>) => void;
  getUserById: (id: number) => User | undefined;
  addUser: (data: Omit<User, 'id' | 'initials' | 'name' | 'status' | 'isOnline' | 'lastSeen' | 'dateCreated' | 'metrics' | 'avatarColor'>) => number;
}

const UsersContext = createContext<UsersContextType | undefined>(undefined);

export const UsersProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(initialUsers.map(user => {
    // Parse name into parts
    const nameParts = user.name.split(' ');
    return {
      ...user,
      lastName: nameParts[0] || '',
      firstName: nameParts[1] || '',
      middleName: nameParts[2] || '',
      birthDate: '1985-03-15',
      additionalPhone: '',
      telegram: '',
      supervisor: 'Не указан',
      startDate: '2020-10-05',
      employeeId: `FD-2024-${String(user.id).padStart(4, '0')}`,
      about: 'Опытный специалист с высшим образованием.',
      address: '',
      passportNumber: '',
    };
  }));

  const updateUser = (id: number, data: Partial<User>) => {
    setUsers(prevUsers =>
      prevUsers.map(user => {
        if (user.id === id) {
          const updatedUser = { ...user, ...data };

          // Update name if firstName, lastName, or middleName changed
          if (data.firstName !== undefined || data.lastName !== undefined || data.middleName !== undefined) {
            const lastName = data.lastName ?? user.lastName ?? '';
            const firstName = data.firstName ?? user.firstName ?? '';
            const middleName = data.middleName ?? user.middleName ?? '';
            updatedUser.name = `${lastName} ${firstName} ${middleName}`.trim();

            // Update initials
            const firstInitial = firstName.charAt(0).toUpperCase();
            const lastInitial = lastName.charAt(0).toUpperCase();
            updatedUser.initials = `${lastInitial}${firstInitial}`;
          }

          return updatedUser;
        }
        return user;
      })
    );
  };

  const getUserById = (id: number) => {
    return users.find(user => user.id === id);
  };

  const avatarColors = [
    'bg-emerald-500',
    'bg-blue-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-orange-500',
    'bg-teal-500',
    'bg-indigo-500',
    'bg-red-500',
  ];

  const addUser = (data: Omit<User, 'id' | 'initials' | 'name' | 'status' | 'isOnline' | 'lastSeen' | 'dateCreated' | 'metrics' | 'avatarColor'>) => {
    const newId = Math.max(...users.map(u => u.id), 0) + 1;
    const lastName = data.lastName || '';
    const firstName = data.firstName || '';
    const middleName = data.middleName || '';
    const name = `${lastName} ${firstName} ${middleName}`.trim();
    const initials = `${lastName.charAt(0).toUpperCase()}${firstName.charAt(0).toUpperCase()}`;
    const avatarColor = avatarColors[newId % avatarColors.length];
    const today = new Date().toLocaleDateString('ru-RU');

    const newUser: User = {
      id: newId,
      name,
      initials,
      position: data.position,
      department: data.department,
      role: data.role,
      email: data.email,
      phone: data.phone,
      status: 'Онлайн',
      isOnline: true,
      avatarColor,
      lastSeen: 'Только что',
      dateCreated: today,
      metrics: {
        created: 0,
        approved: 0,
        overdue: 0,
      },
      firstName,
      lastName,
      middleName,
      birthDate: data.birthDate,
      additionalPhone: data.additionalPhone,
      telegram: data.telegram,
      supervisor: data.supervisor,
      startDate: data.startDate,
      employeeId: data.employeeId || `FD-2024-${String(newId).padStart(4, '0')}`,
      about: data.about,
      address: data.address,
      passportNumber: data.passportNumber,
    };

    setUsers(prevUsers => [...prevUsers, newUser]);
    return newId;
  };

  return (
    <UsersContext.Provider value={{ users, updateUser, getUserById, addUser }}>
      {children}
    </UsersContext.Provider>
  );
};

export const useUsers = () => {
  const context = useContext(UsersContext);
  if (context === undefined) {
    throw new Error('useUsers must be used within a UsersProvider');
  }
  return context;
};
