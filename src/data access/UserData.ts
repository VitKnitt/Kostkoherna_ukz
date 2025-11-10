/* eslint-disable prettier/prettier */
import type { ProfileType } from '../types/userTypes';
const API_URL = 'http://localhost:8080/';

export async function getUserInfo(): Promise<ProfileType> {
  try {
    const response = await fetch(`${API_URL}users/userInfo`, {
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error(`Failed to load user info: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.log('Error during load user:', err);
    throw err;
  }
}

export async function authUser(): Promise<Response> {
  try {
    const response = await fetch(`${API_URL}users/authme`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
    });

    return response;
  } catch (err) {
    console.log('Error during auth check:', err);
    throw err;
  }
}

export async function logoutUser(): Promise<boolean> {
  try {
    const response = await fetch(`${API_URL}users/logout`, {
      method: 'POST',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error(`Logout failed: ${response.status}`);
    }

    console.log('Uživatel byl úspěšně odhlášen.');
    return true;
  } catch (err) {
    console.error('Chyba při odhlášení:', err);
    throw err;
  }
}

export async function loginUser(userName: string, password: string): Promise<string> {
  try {
    const response = await fetch(`${API_URL}users/login`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, password }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: špatné přihlašovací údaje');
      }
      throw new Error(`Login failed: ${response.status}`);
    }

    const text = await response.text();
    return text;
  } catch (err) {
    console.error('Chyba při přihlášení:', err);
    throw err;
  }
}

export async function googleSignup(credential: string): Promise<ProfileType> {
  if (!credential) throw new Error('Missing Google credential');

  try {
    const response = await fetch(`${API_URL}users/googlesignup`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token: credential }),
    });

    if (!response.ok) {
      throw new Error(`Google signup failed: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Chyba při Google signup:', err);
    throw err;
  }
}

export async function changePassword(token: string, newPassword: string): Promise<ProfileType> {
  if (!token) throw new Error('Missing auth token');
  if (!newPassword) throw new Error('Missing new password');

  try {
    const response = await fetch(`${API_URL}users/change-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ newPassword }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        throw new Error('Unauthorized: Invalid token');
      }
      throw new Error(`Password change failed: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Chyba při změně hesla:', err);
    throw err;
  }
}

export async function updateUserInfo(profile: ProfileType): Promise<ProfileType> {
  if (!profile) throw new Error('Missing profile data');

  try {
    const response = await fetch(`${API_URL}users/updateUserInfo`, {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    });

    if (!response.ok) {
      throw new Error(`Failed to update user info: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Chyba při aktualizaci uživatele:', err);
    throw err;
  }
}

export async function signUpUser(
  userName: string,
  email: string,
  password: string
): Promise<ProfileType> {
  if (!userName || !email || !password) {
    throw new Error('Missing signup data');
  }

  try {
    const response = await fetch(`${API_URL}users/signUp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userName, email, password }),
    });

    if (!response.ok) {
      if (response.status === 409) {
        throw new Error('User already exists');
      }
      throw new Error(`Signup failed: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    console.error('Chyba při registraci uživatele:', err);
    throw err;
  }
}
