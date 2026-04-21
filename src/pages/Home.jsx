import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Home = () => {
  const { data } = useContext(AppContext);

  return (
    <div>
      <h1>Dataset</h1>

      {data && data.length > 0 ? (
        data.map((item, index) => (
          <div key={index}>
            <pre>{JSON.stringify(item, null, 2)}</pre>
          </div>
        ))
      ) : (
        <p>Loading data...</p>
      )}
    </div>
  );
};

export default Home;