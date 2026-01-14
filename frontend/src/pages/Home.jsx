import FeaturedLocations from "../components/home/FeaturedLocations";
import MailList from "../components/layout/MailList";
import Footer from "../components/layout/Footer";

const Home = () => {
  return (
    <div className="space-y-20">
      <FeaturedLocations />
      <MailList/>
      <Footer/>
    </div>
  );
};

export default Home;
