'use server';
import qs from 'qs';

export async function getCategories() {
  try {
    const query = qs.stringify({
      populate: {
        icon: true,
        products: {
          count: true,
        },
      },
      fields: ['name'],
    });
    const resp = await fetch(process.env.MAIN_URL + `/categories?${query}`);
    const data = await resp.json();

    if (!resp.ok) {
      return {
        errorMessage: ' An error occured while loading Categories',
      };
    }

    return data;
  } catch {
    return {
      errorMessage: 'Something went wrong',
    };
  }
}

export async function getPopularProducts(productCount) {
  try {
    const query = qs.stringify({
      populate: ['mainImg', 'merchant', 'category'],
      fields: ['name', 'price', 'sold'],
      sort: ['sold:desc'],
      pagination: {
        page: 1,
        pageSize: productCount,
      },
    });
    const resp = await fetch(process.env.MAIN_URL + `/products?${query}`);
    const data = await resp.json();

    if (!resp.ok) {
      return {
        errorMessage: 'An Error occured while loading the Products',
      };
    }

    return data;
  } catch {
    return {
      errorMessage: 'Something Went Wrong',
    };
  }
}

export async function getProduct(productID) {
  try {
    const query = qs.stringify({
      populate: {
        merchant: {
          populate: 'logo',
        },
        mainImg: {
          populate: '*',
        },
        gallery: {
          populate: '*',
        },
        category: {
          populate: 'name',
        },
      },
    });
    const resp = await fetch(process.env.MAIN_URL + `/products/${productID}?${query}`);
    const data = await resp.json();

    if (!resp.ok) {
      return {
        errorMessage: "Couldn't load product",
      };
    }
    return data;
  } catch {
    return {
      errorMessage: 'Something Went Wrong',
    };
  }
}

export async function getPaginatedProducts(currentPag) {
  try {
    const qs = require('qs');
    const query = qs.stringify({
      populate: ['mainImg', 'merchant', 'category'],
      fields: ['name', 'price', 'sold'],
      pagination: {
        page: currentPag,
        pageSize: 6,
      },
    });

    const resp = await fetch(process.env.MAIN_URL + `/products/?${query}`);
    const data = await resp.json();

    const pageCount = data.meta.pagination.pageCount;
    let showingStart = data.meta.pagination.page == 1 ? 1 : (data.meta.pagination.page - 1) * data.meta.pagination.pageSize + 1;
    let showingEnd = data.meta.pagination.page == 1 ? 1 * data.meta.pagination.pageSize : showingStart - 1 + data.meta.pagination.pageSize;
    showingEnd = showingEnd < data.meta.pagination.total ? showingEnd : data.meta.pagination.total;

    if (!resp.ok) {
      return {
        errorMessage: 'An Error occured while loading the Products',
      };
    }

    if (currentPag > pageCount) {
      return {
        errorMessage: 'sdsd',
      };
    }

    return { data: data.data, pageCount, showingStart, showingEnd };
  } catch {
    return {
      errorMessage: 'Something went wrong',
    };
  }
}

export async function getProducts(currentPag, sort, categoryOption, min, max, search) {
  let sortOption = '';
  let categorySelections = [];

  if (categoryOption === undefined) {
    categorySelections = [];
  } else if (Array.isArray(categoryOption)) {
    categorySelections = categoryOption.map((item) => {
      return +item;
    });
  } else if (typeof categoryOption === 'string') {
    categorySelections = [+categoryOption];
  }

  switch (sort) {
    case 'Price: Low to High':
      sortOption = 'price:asc';
      break;
    case 'Price: High to Low':
      sortOption = 'price:desc';
      break;
    case 'Best Seller':
      sortOption = 'sold:desc';
      break;
  }

  try {
    const qs = require('qs');
    const query = qs.stringify({
      populate: ['mainImg', 'merchant', 'category'],
      fields: ['name', 'price', 'sold'],
      sort: [sortOption],
      filters: {
        category: {
          id: {
            $in: categorySelections,
          },
        },
        $and: [
          {
            price: {
              $gte: min,
            },
          },
          {
            price: {
              $lte: max,
            },
          },
        ],
        name: {
          $containsi: search,
        },
      },
      pagination: {
        page: currentPag,
        pageSize: 9,
      },
    });

    const resp = await fetch(process.env.MAIN_URL + `/products/?${query}`);
    const data = await resp.json();
    const { page, pageSize, total, pageCount } = data.meta.pagination;

    let showingStart = total === 0 ? 0 : (page - 1) * pageSize + 1;
    let showingEnd = Math.min(showingStart + pageSize - 1, total);

    if (pageCount > 0) {
      if (!resp.ok || page > pageCount) {
        return {
          errorMessage: 'An Error occured while loading the Products',
        };
      }
    }

    return { data: data.data, pageCount, showingStart, showingEnd };
  } catch {
    return {
      errorMessage: 'Something went wrong',
    };
  }
}

export async function getSuggestedProducts(merchantId, productCount) {
  try {
    const query = qs.stringify({
      populate: ['mainImg', 'merchant', 'category'],
      fields: ['name', 'price', 'sold'],
      filters: {
        merchant: {
          id: {
            $in: merchantId,
          },
        },
      },
      pagination: {
        page: 1,
        pageSize: productCount,
      },
    });

    const resp = await fetch(process.env.MAIN_URL + `/products/?${query}`);
    const data = await resp.json();

    if (!resp.ok) {
      return {
        errorMessage: 'An Error occured while loading the Products',
      };
    }
    return { data: data.data };
  } catch {
    return {
      errorMessage: 'Something went wrong',
    };
  }
}

// export async function getSearchedProducts(search, currentPag) {
//   try {
//     const qs = require('qs');
//     const query = qs.stringify({
//       populate: ['mainImg', 'merchant', 'category'],
//       fields: ['name', 'price', 'sold'],
//       filters: {
//         name: {
//           $containsi: search,
//         },
//       },
//       pagination: {
//         page: currentPag,
//         pageSize: 9,
//       },
//     });
//   } catch {}
// }
