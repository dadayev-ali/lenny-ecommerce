'use server';
import qs from 'qs';
import { cookies } from 'next/headers';
import { revalidateTag } from 'next/cache';
import { get, post, update, del } from './fetch';

export async function PgetCartProductsCount() {
  const query = qs.stringify({
    populate: {
      p_cart_items: {
        fields: ['Count'],
      },
    },
  });
  const userId = cookies().get('userId')?.value;
  const url = process.env.MAIN_URL + `/p-users/${userId}?${query}`;
  const resp = await get(url, {
    next: {
      tags: ['pcart'],
    },
  });

  if (resp.hasError !== true) {
    return {
      count: resp.data.attributes.p_cart_items.data.reduce((acc, item, index) => {
        return acc + item.attributes.Count;
      }, 0),
    };
  }

  return resp;
}

export async function PgetCartProducts() {
  const query = qs.stringify({
    populate: {
      p_cart_items: {
        populate: {
          product: {
            populate: {
              mainImg: {
                populate: '*',
              },
              merchant: {
                populate: '*',
              },
            },
          },
        },
      },
    },
  });
  const userId = cookies().get('userId')?.value;
  const url = process.env.MAIN_URL + `/p-users/${userId}?${query}`;
  const resp = get(url, {
    next: {
      tags: ['pcart'],
    },
  });
  return resp;
}

export async function PgetSelectedCartProducts() {
  const query = qs.stringify({
    populate: {
      p_cart_items: {
        populate: ['product'],
        filters: {
          isSelected: {
            $eq: true,
          },
        },
      },
    },
    fields: ['id'],
  });
  const userId = cookies().get('userId')?.value;
  const url = process.env.MAIN_URL + `/p-users/${userId}?${query}`;
  const resp = get(url, {
    next: {
      tags: ['pcart'],
    },
  });
  return resp;
}

export async function PaddToCart(productId) {
  const query = qs.stringify({
    populate: {
      p_cart_items: {
        populate: '*',
      },
    },
  });
  const userId = cookies().get('userId')?.value;
  const url1 = process.env.MAIN_URL + `/p-users/${userId}?${query}`;

  const data = await get(url1);

  let count = 0;
  let cartItemId = 0;
  data.data.attributes.p_cart_items.data.forEach((item) => {
    if (item.attributes.product.data.id === Number(productId)) {
      count = item.attributes.Count;
      cartItemId = item.id;
    }
  });

  if (count === 0) {
    const url = process.env.MAIN_URL + '/p-cart-items';
    const resp = await post(url, {
      body: {
        data: {
          product: productId,
          Count: ++count,
          isSelected: true,
          p_user: userId,
        },
      },
    });
    revalidateTag('pcart');
    return resp;
  } else {
    const url = process.env.MAIN_URL + `/p-cart-items/${cartItemId}`;
    const resp = await update(url, {
      body: {
        data: {
          product: productId,
          Count: ++count,
          isSelected: true,
          p_user: userId,
        },
      },
    });
    revalidateTag('pcart');
    return resp;
  }
}

export async function PdecreaseCartProduct(productId) {
  const query = qs.stringify({
    populate: {
      p_cart_items: {
        populate: '*',
      },
    },
  });
  const userId = cookies().get('userId')?.value;
  const url1 = process.env.MAIN_URL + `/p-users/${userId}?${query}`;

  const data = await get(url1);

  let count = 0;
  let cartItemId = 0;
  data.data.attributes.p_cart_items.data.forEach((item) => {
    if (item.attributes.product.data.id === Number(productId)) {
      count = item.attributes.Count;
      cartItemId = item.id;
    }
  });
  if (count >= 2) {
    const url = process.env.MAIN_URL + `/p-cart-items/${cartItemId}`;
    const resp = await update(url, {
      body: {
        data: {
          product: productId,
          Count: --count,
          p_user: userId,
        },
      },
    });
    revalidateTag('pcart');
    return resp;
  }
  return;
}

export async function PremoveCartProduct(cartItemId) {
  const url = process.env.MAIN_URL + `/p-cart-items/${cartItemId}`;
  const resp = await del(url);
  revalidateTag('pcart');
  return resp;
}

export async function PsetSelect(cartItemId, isSelected) {
  const userId = cookies().get('userId')?.value;
  const url = process.env.MAIN_URL + `/p-cart-items/${cartItemId}`;
  const resp = await update(url, {
    body: {
      data: {
        isSelected,
        p_user: userId,
      },
    },
  });
  revalidateTag('pcart');
  return resp;
}

export async function getPublicUserBasketCount() {
  try {
    const query = qs.stringify({
      populate: {
        p_cart_items: {
          count: true,
        },
      },
    });
    const userId = cookies().get('userId')?.value;

    const resp = await fetch(process.env.MAIN_URL + `/p-users/${userId}?${query}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    let data = await resp.json();

    const productCount = data.data.attributes.p_cart_items.data.attributes.count;

    return {
      productCount,
    };
  } catch {
    return { errorMessage: 'Something went wrong' };
  }
}

export async function getPublicUserBasket() {
  try {
    const query = qs.stringify({
      populate: {
        p_cart_items: {
          populate: {
            product: { populate: { merchant: { populate: ['logo'] }, mainImg: { populate: 'url' } } },
          },
        },
      },
    });
    const userId = cookies().get('userId')?.value;

    const resp = await fetch(process.env.MAIN_URL + `/p-users/${userId}?${query}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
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

export async function removeFromPublicBasket(productId) {
  try {
    const resp = await fetch(process.env.MAIN_URL + `/p-cart-items/${productId}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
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

export async function updatePublicProductCount(cartItemID, count) {
  try {
    const resp = await fetch(process.env.MAIN_URL + `/p-cart-items/${cartItemID}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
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

export async function addToPublicBasket(productId, userId) {
  try {
    const resp = await fetch(process.env.MAIN_URL + `/p-cart-items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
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

export async function getPublicSelectedProducts() {
  try {
    const query = qs.stringify({
      populate: {
        p_cart_items: {
          populate: ['product'],
          filters: {
            isSelected: {
              $eq: true,
            },
          },
        },
      },
    });
    const userId = cookies().get('userId')?.value;

    const resp = await fetch(process.env.MAIN_URL + `/p-users/${userId}?${query}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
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

export async function setPublicProductSelected(cartItemID, isSelected) {
  try {
    const userId = cookies().get('userId')?.value;
    const resp = await fetch(process.env.MAIN_URL + `/cart-items/${cartItemID}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ data: { p_user: userId, isSelected: isSelected } }),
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
