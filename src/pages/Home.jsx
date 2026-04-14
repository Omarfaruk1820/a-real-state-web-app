import Agent from "../features/dashboard/agent/Agent";
import Banner from "./Banner";
import Properties from "./../property/Properties";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
       <Properties></Properties>
      <Agent></Agent>
     
    </div>
  );
};

export default Home;
