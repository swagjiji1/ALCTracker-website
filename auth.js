(function (global) {
  const STORAGE_KEY = 'campus_auth_users';
  const CURRENT_USER_KEY = 'campus_current_user';

  const demoUsers = [
    {
      id: 1,
      fullName: 'Demo Student',
      studentId: '2024001',
      email: 'student@example.com',
      password: 'student123',
      role: 'student',
    },
    {
      id: 2,
      fullName: 'Demo Admin',
      studentId: 'ADMIN01',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'administrator',
    },
  ];

  function getStorage() {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
    return null;
  }

  function readUsers() {
    const storage = getStorage();
    if (!storage) {
      return demoUsers.slice();
    }

    const rawUsers = storage.getItem(STORAGE_KEY);
    if (!rawUsers) {
      storage.setItem(STORAGE_KEY, JSON.stringify(demoUsers));
      return demoUsers.slice();
    }

    try {
      const parsedUsers = JSON.parse(rawUsers);
      return Array.isArray(parsedUsers) && parsedUsers.length > 0 ? parsedUsers : demoUsers.slice();
    } catch (error) {
      return demoUsers.slice();
    }
  }

  function writeUsers(users) {
    const storage = getStorage();
    if (storage) {
      storage.setItem(STORAGE_KEY, JSON.stringify(users));
    }
  }

  function authenticateUser(email, password) {
    const users = readUsers();
    const normalizedEmail = (email || '').trim().toLowerCase();
    const match = users.find((user) => user.email.toLowerCase() === normalizedEmail && user.password === password);

    if (!match) {
      return null;
    }

    const user = { ...match };
    const storage = getStorage();
    if (storage) {
      storage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
    }

    return user;
  }

  function registerUser(userData) {
    const users = readUsers();
    const email = (userData.email || '').trim().toLowerCase();

    if (users.some((user) => user.email.toLowerCase() === email)) {
      return { ok: false, message: 'An account with this email already exists.' };
    }

    const newUser = {
      id: Date.now(),
      fullName: (userData.fullName || '').trim(),
      studentId: (userData.studentId || '').trim(),
      email,
      password: userData.password,
      role: 'student',
    };

    users.push(newUser);
    writeUsers(users);

    const storage = getStorage();
    if (storage) {
      storage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    }

    return { ok: true, user: newUser };
  }

  function logoutUser() {
    const storage = getStorage();
    if (storage) {
      storage.removeItem(CURRENT_USER_KEY);
    }
  }

  function getCurrentUser() {
    const storage = getStorage();
    if (!storage) {
      return null;
    }

    const rawUser = storage.getItem(CURRENT_USER_KEY);
    return rawUser ? JSON.parse(rawUser) : null;
  }

  const api = {
    authenticateUser,
    registerUser,
    logoutUser,
    getCurrentUser,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }

  global.CampusAuth = api;
})(typeof window !== 'undefined' ? window : globalThis);
