import React from 'react';
import Breadcrumb from '&/Breadcrumb/Breadcrumb';
import ProductDetail from '&/ProductDetail/ProductDetail';
import MerchantInfo from '&/MerchantInfo/MerchantInfo';
import ProductReviews from '&/ProductReviews/ProductReviews';
import ReviewMain from '&/ReviewMain.jsx/ReviewMain';
import ProductCard from '&/common/ProductCard';
import { getProduct, getSuggestedProducts } from '@/actions/products';
import Page404 from '&/Error/Page404';
import SectionHeader from '@/components/SectionHeader/SectionHeader';
import { getProfile } from '@/actions/auth';
import { getUserBasket } from '@/actions/basket';

const page = async ({ params }) => {
  const details = await getProfile();
  const basket = await getUserBasket();
  const { data: product, errorMessage } = await getProduct(params.id);

  if (errorMessage) {
    return <Page404 />;
  }

  const { data: products, errorMessage2 } = await getSuggestedProducts(product.attributes.merchant.data.id, 5);

  const productCategory = product.attributes.category.data.attributes.name;
  const productName = product.attributes.name;
  const productId = product.id;

  const path = [
    { name: 'Home', path: '/' },
    { name: productCategory, path: `/products/1?ctg=${product.attributes.category.data.id}&` },
    { name: productName, path: `/product/${product.id}` },
  ];

  const photo = process.env.BASE_URL + product.attributes.mainImg.data.attributes.url;
  let imageLinks = [photo];

  product.attributes.gallery.data.map((item) => {
    const photo = process.env.BASE_URL + item.attributes.url;
    imageLinks.push(photo);
  });

  return (
    <div className="container">
      <div className="mb-6 mt-8 md:mb-8 md:mt-[60px]">
        <Breadcrumb path={path} />
      </div>
      <div>
        <ProductDetail
          details={details}
          basketProducts={basket}
          productId={productId}
          imageLinks={imageLinks}
          name={product.attributes.name}
          soldCount={product.attributes.sold}
          star="4.8"
          price={product.attributes.price}
          description={product.attributes.desc}
        />
      </div>
      <div className="mb-8 mt-6 h-[1px] w-full bg-darkGrey-100 md:mb-8 md:mt-[52px] "></div>
      <div>
        <MerchantInfo
          brend={product.attributes.merchant.data.attributes.name}
          country={product.attributes.merchant.data.attributes.location}
          logoURL={process.env.BASE_URL + product.attributes.merchant.data.attributes.logo.data.attributes.url}
        />
      </div>
      <div className="mb-8 mt-6 h-[1px] w-full bg-darkGrey-100 md:mb-8 md:mt-[52px] "></div>
      <ProductReviews />
      <ReviewMain />
      <div className="mb-8 mt-6 h-[1px] w-full bg-darkGrey-100 md:mb-8 md:mt-[52px] "></div>
      <SectionHeader
        title="Suggested Products"
        buttonTitle="View Detail"
      />
      <div className="my-7 grid w-full grid-cols-2 gap-x-[17px] gap-y-6 md:my-[52px] md:grid-cols-4 md:gap-8 md:gap-x-6">
        {products.map((product) => {
          const name = product.attributes.name;
          const price = product.attributes.price;
          const sold = product.attributes.sold;
          const image = process.env.BASE_URL + product.attributes.mainImg.data.attributes.url;
          const detail = product.attributes.merchant.data.attributes.location;
          if (productId != product.id) {
            return (
              <ProductCard
                isViewChange={false}
                key={product.id}
                id={product.id}
                url={image}
                name={name}
                price={price}
                detail={detail}
                star="4.8"
                soldCount={sold}
              />
            );
          }
        })}
      </div>
    </div>
  );
};

export default page;
