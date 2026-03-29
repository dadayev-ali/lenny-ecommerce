import Collection from '@/components/Collection/Collection';
import FeaturedCategory from '&/FeaturedCategory/FeaturedCategory';
import PopularProducts from '&/PopularProducts/PopularProducts';
import IpadOffer from '&/IpadOffer/IpadOffer';
import LennyArticles from '&/LennyArticles/LennyArticles';
import { getProfile } from '@/actions/auth';
import { getUserBasket } from '@/actions/basket';

const Home = async () => {
  const details = await getProfile();
  const basket = await getUserBasket();

  return (
    <div>
      <Collection
        basketProducts={basket}
        userDetails={details}
      />
      <FeaturedCategory />
      <PopularProducts />
      <IpadOffer />
      <LennyArticles />
    </div>
  );
};

export default Home;
