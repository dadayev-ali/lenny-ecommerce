'use server';
import { cookies } from 'next/headers';

export async function loginUser(email, password) {
  try {
    const resp = await fetch(process.env.MAIN_URL + '/auth/local', {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
      },
      body: JSON.stringify({ identifier: email, password }),
    });
    let data = await resp.json();

    if (!resp.ok) {
      return {
        errorMessage: data.error.message,
      };
    }

    const oneDay = new Date().getTime() + 14 * 24 * 60 * 60 * 1000;
    cookies().set({
      name: 'JWTToken',
      value: data.jwt,
      httpOnly: true,
      path: '/',
      expires: oneDay,
    });
    return data;
  } catch {
    return { errorMessage: 'Something went wrong' };
  }
}

export async function registerUser(name, email, password) {
  try {
    const resp = await fetch(process.env.MAIN_URL + '/auth/local/register', {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
      },
      body: JSON.stringify({ username: name, email, password }),
    });
    let data = await resp.json();

    if (!resp.ok) {
      return {
        errorMessage: data.error.message,
      };
    }

    const oneDay = new Date().getTime() + 14 * 24 * 60 * 60 * 1000;
    cookies().set({
      name: 'JWTToken',
      value: data.jwt,
      httpOnly: true,
      path: '/',
      expires: oneDay,
    });
    return data;
  } catch {
    return { errorMessage: 'Something went wrong' };
  }
}

export async function logoutUser() {
  cookies().delete('JWTToken');
  return;
}

export async function getProfile() {
  try {
    if (cookies().has('JWTToken')) {
      const resp = await fetch(process.env.MAIN_URL + '/users/me', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + cookies().get('JWTToken').value,
        },
      });
      let data = await resp.json();

      if (!resp.ok) {
        cookies().delete('JWTToken');
        return { isAuth: false };
      }

      return {
        ...data,
        isAuth: true,
      };
    } else {
      return { isAuth: false };
    }
  } catch {
    return { errorMessage: 'Something went wrong' };
  }
}

export async function getProfileFromMiddle(token) {
  try {
    let data = await fetch(process.env.MAIN_URL + '/users/me', {
      method: 'GET',
      headers: {
        'Content-type': 'application/json',
        Authorization: 'Bearer ' + token,
      },
    });

    if (!data.ok) {
      return {
        isAuth: false,
      };
    }

    data = await data.json();

    return { isAuth: true, data };
  } catch {
    return {
      backendError: 'Something went wrong with server',
    };
  }
}
