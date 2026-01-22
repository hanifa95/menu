import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Single = () => {
  const [details, setDetails] = useState([]);
  const params = useParams();
  const id = params.id;

  // const [name,setName] = useState('');

  const getDetails = async () => {
    const response = await axios({
      method: "get",
      url: "https://695ff14b7f037703a81543ad.mockapi.io/user/" + id,
    });
    console.log("responce", response);

    if (response.status == 200) {
      setDetails(response.data);
    }
  };

  useEffect(() => {
    getDetails();
  }, []);

  return (
    <div>
      {/* <h1>Edit</h1>
            <input defaultValue={name.name} type="text" onChange={(e)=>setName(e.target.value)} /> */}

      {/* <button onClick={EditDetail}>Edit</button> */}

      {details != null && (
        <>
          <h1 className="text-danger  text-center mt-4">Details</h1>
          <h4 className="text-center">Name:{details.name}</h4>
          <div className="text-center">
            <img src={details.avatar} alt="" className="pt-3" width={"400px"} height={'300px'} />
          </div>

        
      
          <p className="pt-5 ps-5 text-center">{details.description} </p>
          <p className="text-center ">Jenre: {details.jenre}</p>
          <p className="text-center">Poster: {details.poster}</p>
          <p className="text-center">Rating:{details.rating}</p>
          <p className="text-center">Year: {details.year}</p>
         
        </>
      )}
    </div>
  );
};

export default Single;