'use server';
import qs from 'qs';
import { cookies } from 'next/headers';
import { revalidateTag } from 'next/cache';
import { get } from './fetch';

export async function getUserBasketCount() {
  const query = qs.stringify({
    populate: {
      cart_items: {
        fields: ['Count'],
      },
    },
  });
  const url = process.env.MAIN_URL + `/users/me?${query}`;
  const resp = await get(url, {
    headers: {
      Authorization: 'Bearer ' + cookies().get('JWTToken')?.value,
    },
    next: {
      tags: ['cart'],
    },
  });

  if (resp.hasError !== true) {
    return {
      count: resp.cart_items.reduce((acc, item, index) => {
        return acc + item.Count;
      }, 0),
    };
  }

  return resp;
}

export async function getUserBasket() {
  try {
    const query = qs.stringify({
      populate: {
        cart_items: {
          populate: {
            product: { populate: { merchant: { populate: ['logo'] }, mainImg: { populate: 'url' } } },
          },
        },
      },
    });

    const resp = await fetch(process.env.MAIN_URL + `/users/me?${query}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + cookies().get('JWTToken')?.value,
      },
      next: { tags: ['basket'] },
    });
    let data = await resp.json();

    if (resp.status === 401) {
      return { errorMessage: 'something' };
    }

    return { data };
  } catch {
    return { errorMessage: 'Something went wrong' };
  }
}

export async function removeFromBasket(productId) {
  try {
    const resp = await fetch(process.env.MAIN_URL + `/cart-items/${productId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + cookies().get('JWTToken')?.value,
      },
    });

    if (!resp.ok) {
      return { errorMessage: 'Something went wrong' };
    }

    revalidateTag('basket');

    return {
      response: true,
      message: 'Succesfully removed',
    };
  } catch {
    return {
      errorMessage: 'Something went wrong',
    };
  }
}

export async function updateProductCount(cartItemID, count) {
  try {
    const resp = await fetch(process.env.MAIN_URL + `/cart-items/${cartItemID}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + cookies().get('JWTToken')?.value,
      },
      body: JSON.stringify({ data: { Count: Number(count) } }),
    });

    if (!resp.ok) {
      return { errorMessage: 'Something went wrong' };
    }
    revalidateTag('basket');
    return {
      response: true,
      message: 'Succesfully removed',
    };
  } catch {
    return {
      errorMessage: 'Something went wrong',
    };
  }
}

export async function addToBasket(productId, userId) {
  try {
    const resp = await fetch(process.env.MAIN_URL + `/cart-items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + cookies().get('JWTToken')?.value,
      },
      body: JSON.stringify({
        data: {
          product: +productId,
          Count: 1,
          user: +userId,
        },
      }),
    });

    if (!resp.ok) {
      return { errorMessage: 'Something went wrong1' };
    }

    revalidateTag('basket');
    return {
      message: 'Succesfully Added',
    };
  } catch {
    return {
      errorMessage: 'Something went wrong2',
    };
  }
}

export async function getSelectedProducts() {
  try {
    const query = qs.stringify({
      populate: {
        cart_items: {
          populate: ['product'],
          filters: {
            isSelected: {
              $eq: true,
            },
          },
        },
      },
    });

    const resp = await fetch(process.env.MAIN_URL + `/users/me?${query}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + cookies().get('JWTToken')?.value,
      },
      next: { tags: ['basket'] },
    });
    let data = await resp.json();

    if (resp.status === 401) {
      return { errorMessage: 'Something went wrong' };
    }

    return { data };
  } catch {
    return { errorMessage: 'Something went wrong' };
  }
}

export async function setProductSelected(cartItemID, isSelected) {
  try {
    const resp = await fetch(process.env.MAIN_URL + `/cart-items/${cartItemID}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + cookies().get('JWTToken')?.value,
      },
      body: JSON.stringify({ data: { isSelected: isSelected } }),
    });

    if (!resp.ok) {
      return { errorMessage: 'Something went wrong' };
    }
    revalidateTag('basket');
    return {
      response: true,
      message: 'Succesfully removed',
    };
  } catch {
    return {
      errorMessage: 'Something went wrong',
    };
  }
}
