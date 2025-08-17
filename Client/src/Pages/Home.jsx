import Banner from "../Components/Banner";
import BestSeller from "../Components/BestSeller";
import Category from "../Components/Category";
import NewsLetter from "../Components/NewsLetter";

const Home = () => {
  return (
    <div className="mt-10">
      <Banner />
      <Category />
      <BestSeller/>
      <NewsLetter />
    </div>
  );
};
export default Home;