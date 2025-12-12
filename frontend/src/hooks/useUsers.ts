import { useQuery } from '@tanstack/react-query';
import api from '../api/axios';

// Define the User type (you should share this with backend or have a shared types file)
export interface User {
    id: number;
    email: string;
    name?: string | null;
    // add other fields as needed
}

// Fetch function
const fetchUsers = async (): Promise<User[]> => {
    const { data } = await api.get<User[]>('/users');
    return data;
};

// Hook
export const useUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: fetchUsers,
    });
};
