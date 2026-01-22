import axios from "axios";
import { useEffect, useState } from "react";

const Film = () => {
  const [notes, setNotes] = useState([]);
  const [name, setName] = useState("");
  const [year, setYear] = useState("");


  const addFilm = async () => {
    const response = await axios({
      method: "post",
      url: "https://695ff14b7f037703a81543ad.mockapi.io/user",
      data: {
        name: name,
        year: year
      }
    });
    
    if (response.status == 201 || response.status == 200) {
      setNotes([...notes, response.data]);
      alert("Film added successfully");
    }
  };

  const getFilm = async () => {
    const response = await axios({
      method: "get",
      url: "https://695ff14b7f037703a81543ad.mockapi.io/user",
    });
    console.log(response.data);
    if (response.status == 200) {
      setNotes(response.data);
    }
  };

  const deleteFilm = async (id) => {
    const response = await axios({
      method: "delete",
      url: `https://695ff14b7f037703a81543ad.mockapi.io/user/${id}`,
    });
    if (response.status == 200) {
      getFilm();
      alert("Film deleted successfully");
    }
  };

  useEffect(() => {
    getFilm();
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <h1 className="ms-5 ps-5 pt-5 pb-3 text-warning text-center">Films</h1>
          <div className="">
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="col-6 ms-5 "
            />
            <input type="text" placeholder="Year"
            onChange={(e) => setYear(e.target.value)}
            className="col-4 mb-3 ms-5 mt-3"
            />
          </div>

          <button className="btn btn-warning ms-5 mb-4  mt-3 col-2" onClick={addFilm}>
            Add Film
          </button>

          {notes.length !== 0 && (
            <>
              <div className="row ">
                {notes.map((note) => (
                  <div className="col-3 card mt-3 mb-3 ps-5 ms-5 pt-3 bg-info-subtle ">
                    <h2 className="text-center  pb-4">{note.name}</h2>
                    <a href={"/single/" + note.id}>
                      <img
                        src={note.avatar}
                        alt=""
                        className=""
                        width={"250px"}
                        height={'150px'}
                      />
                    </a>
                    
                    <h5>{note.id}</h5>
                 
                    <p>Poster: {note.poster}</p>
                    <p>Jenre: {note.jenre}</p>
                   
                    <button
                      className="btn btn-warning mb-3 me-4"
                      onClick={() => deleteFilm(note.id)}
                    >
                      Удалить
                    </button>
                    <button className="btn btn-warning mb-4 me-4">
                      В избранное
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Film;
