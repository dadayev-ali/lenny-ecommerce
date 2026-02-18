'use server';
import { cookies } from 'next/headers';

export async function getPublicUserId(userId) {
  const resp = await fetch(process.env.MAIN_URL + `/p-users/${userId}`, {
    method: 'GET',
    headers: {
      'Content-type': 'application/json',
    },
  });
  const data = resp.json();

  if (!resp.ok) {
    return { errorMessage: 'Something went error' };
  }

  return data;
}

export async function createPublicUser() {
  const resp = await fetch(process.env.MAIN_URL + '/p-users', {
    method: 'POST',
    headers: {
      'Content-type': 'application/json',
    },
    body: JSON.stringify({
      data: {},
    }),
  });
  const data = resp.json();

  if (!resp.ok) {
    return { errorMessage: 'Something went error' };
  }

  return data;
}
