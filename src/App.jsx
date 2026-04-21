import { useEffect, useContext } from "react";
import { getToken, getDataset } from "./services/api";
import { AppContext } from "./context/AppContext";
import AppRouter from "./router/AppRouter";

function App() {
  const { dispatch } = useContext(AppContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getToken("E0323031", "474964", "SET A");
        const dataset = await getDataset(res.token, res.dataUrl);

        dispatch({
          type: "SET_DATA",
          payload: dataset,
        });
        } catch (error) {
          console.error(error);
        }
      };

    fetchData();
  }, []);

  return <AppRouter />;
}

export default App;

