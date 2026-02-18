import Collection from '@/components/Collection/Collection';
import FeaturedCategory from '&/FeaturedCategory/FeaturedCategory';
import PopularProducts from '&/PopularProducts/PopularProducts';
import IpadOffer from '&/IpadOffer/IpadOffer';
import LennyArticles from '&/LennyArticles/LennyArticles';

export default function Home() {
  return (
    <div>
      <Collection />
      <FeaturedCategory />
      <PopularProducts />
      <IpadOffer />
      <LennyArticles />
    </div>
  );
}
