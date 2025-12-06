export interface Vaccination {
  name: string;
  dateTaken: string;
  nextDate: string;
  completed: boolean;
  description: string;
}

export interface Pet {
  type: string;
  breed: string;
  vaccinations: Vaccination[];
}

export interface User {
  username: string;
  mobile: string;
  password: string;
  pets: Pet[];
}

const STORAGE_KEY = 'petVaccinationTracker';

export const getUsers = (): User[] => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data).users : [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ users }));
};

export const getCurrentUser = (): User | null => {
  const username = sessionStorage.getItem('currentUser');
  if (!username) return null;
  const users = getUsers();
  return users.find(u => u.username === username) || null;
};

export const setCurrentUser = (username: string) => {
  sessionStorage.setItem('currentUser', username);
};

export const logout = () => {
  sessionStorage.removeItem('currentUser');
};

export const login = (username: string, password: string): boolean => {
  const users = getUsers();
  const user = users.find(u => u.username === username && u.password === password);
  if (user) {
    setCurrentUser(username);
    return true;
  }
  return false;
};

export const signup = (username: string, mobile: string, password: string): boolean => {
  const users = getUsers();
  if (users.some(u => u.username === username)) {
    return false;
  }
  users.push({
    username,
    mobile,
    password,
    pets: []
  });
  saveUsers(users);
  setCurrentUser(username);
  return true;
};

export const updateUser = (user: User) => {
  const users = getUsers();
  const index = users.findIndex(u => u.username === user.username);
  if (index !== -1) {
    users[index] = user;
    saveUsers(users);
  }
};
