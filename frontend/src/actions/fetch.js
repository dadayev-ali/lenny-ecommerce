'use server';

export async function post(url, { headers, body, props } = {}) {
  try {
    const resp = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-type': 'application/json',
        Accept: 'application/json',
        ...headers,
      },
      body: JSON.stringify(body),
      props,
    });

    if (!resp.ok) {
      const info = await resp.json();
      return {
        hasError: true,
        type: 'client',
        info,
      };
    }

    const data = await resp.json();

    return data;
  } catch {
    return {
      hasError: true,
      type: 'server',
    };
  }
}

export async function get(url, { headers, body, props } = {}) {
  try {
    const resp = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-type': 'application/json',
        Accept: 'application/json',
        ...headers,
      },
      body: JSON.stringify(body),
      props,
    });

    if (!resp.ok) {
      const info = await resp.json();
      return {
        hasError: true,
        type: 'client',
        info,
      };
    }

    const data = await resp.json();

    return data;
  } catch {
    return {
      hasError: true,
      type: 'server',
    };
  }
}

export async function update(url, { headers, body, props } = {}) {
  try {
    const resp = await fetch(url, {
      method: 'PUT',
      headers: {
        'Content-type': 'application/json',
        Accept: 'application/json',
        ...headers,
      },
      body: JSON.stringify(body),
      props,
    });

    if (!resp.ok) {
      const info = await resp.json();
      return {
        hasError: true,
        type: 'client',
        info,
      };
    }

    const data = await resp.json();

    return data;
  } catch {
    return {
      hasError: true,
      type: 'server',
    };
  }
}

export async function del(url, { headers, body, props } = {}) {
  try {
    const resp = await fetch(url, {
      method: 'DELETE',
      headers: {
        'Content-type': 'application/json',
        Accept: 'application/json',
        ...headers,
      },
      body: JSON.stringify(body),
      props,
    });

    if (!resp.ok) {
      const info = await resp.json();
      return {
        hasError: true,
        type: 'client',
        info,
      };
    }

    const data = await resp.json();

    return data;
  } catch {
    return {
      hasError: true,
      type: 'server',
    };
  }
}
