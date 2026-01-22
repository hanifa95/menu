import axios from "axios";
import { useEffect, useState } from "react";

const Menu = () => {
  const [notes, setNotes] = useState([]);
  const [name, setName] = useState("");
  const [image, setImage] = useState("");


  const addNote = async () => {
    const response = await axios({
      method: "post",
      url: "https://695ff14b7f037703a81543ad.mockapi.io/menu",
      data: {
        name: name,
        image: image
      }
    });
    if (response.status == 201 || response.status == 200) {
      setNotes([...notes, response.data]);
      alert("Note added successfully");
      setName('')
      setImage('')
    }
  };

  const getNotes = async () => {
    const response = await axios({
      method: "get",
      url: "https://695ff14b7f037703a81543ad.mockapi.io/menu",
    });
    console.log(response.data);
    if (response.status == 200) {
      setNotes(response.data);
    }
  };

  const deleteNote = async (id) => {
    const response = await axios({
      method: "delete",
      url: `https://695ff14b7f037703a81543ad.mockapi.io/menu/${id}`,
    });
    if (response.status == 200) {
      getNotes();
      alert("Note deleted successfully");
    }
  };

  useEffect(() => {
    getNotes();
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        <div className="col-12">
          <h1 className="ms-5 ps-5 pt-5 pb-3 text-danger">Menu</h1>
          <div className="">
            <input
              type="text"
              onChange={(e) => setName(e.target.value)}
              placeholder="Name"
              className="col-6 ms-5 "
              value={name}
            />
            <input type="text" placeholder="Image"
            onChange={(e) => setImage(e.target.value)}
            className="col-4 mb-3 ms-5 mt-3"
            value={image}
            />
          </div>

          <button className="btn btn-danger ms-5 mb-4  mt-3 col-2"  onClick={addNote}>
            Add Menu
          </button>

          {notes.length !== 0 && (
            <>
              <div className="row ">
                {notes.map((note) => (
                  <div className="col-3 card mt-3 mb-3 ps-5 ms-5 pt-3 bg-secondary-subtle  ">
                    <a href={"/details/" + note.id}>
                      <img
                        src={note.image}
                        alt=""
                        className=""
                        width={"250px"}
                      />
                    </a>
                    <h2 className="text-center">{note.name}</h2>
                    <p className="text-center">Price: {note.price}</p>
                    <button
                      className="btn btn-danger mb-3 me-4"
                      onClick={() => deleteNote(note.id)}
                    >
                      Удалить
                    </button>
                    <button className="btn btn-danger mb-4 me-4">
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

export default Menu;
