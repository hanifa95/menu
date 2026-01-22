import axios from "axios";
import { useEffect, useState } from "react";


const Weather = () =>{
//    const [notes, setNotes] = useState([]);
//    const [city, setCity] = useState('');
//    const [day, setDay] = useState('');
   

//    const addNote = async () =>{
//     const responce = await axios({
//         method: 'post',
//         url: 'https://696f984ca06046ce61874476.mockapi.io/weather',
//         data: {
//             city: city,
//             day: day
//         }
//     })
//     if (responce.status == 201 || responce.status == 200) {
//         setNotes([...notes, responce.data]);
//         alert('Note added successfully');
//         setCity('')
//         setDay('')
//     }
//    };

//    const getNotes = async () => {
//     const response = await axios({
//       method: "get",
//       url: "https://695ff14b7f037703a81543ad.mockapi.io/menu",
//     });
//     console.log(response.data);
//     if (response.status == 200) {
//       setNotes(response.data);
//     }
//   };

//   const deleteNote = async (id) => {
//     const response = await axios({
//       method: "delete",
//       url: `https://695ff14b7f037703a81543ad.mockapi.io/menu/${id}`,
//     });
//     if (response.status == 200) {
//       getNotes();
//       alert("Note deleted successfully");
//     }
//   };

//   useEffect(() => {
//     getNotes
//   }, []);

const [notes, setNotes] = useState([]);
const [city, setCity] = useState("");
const [date, setDate] = useState("");


const addNote = async () => {
  const response = await axios({
    method: "post",
    url: "https://696f984ca06046ce61874476.mockapi.io/weather",
    data: {
      city: city,
      date: date
    }
  });
  if (response.status == 201 || response.status == 200) {
    setNotes([...notes, response.data]);
    alert("Note added successfully");
    setCity('')
    setDate('')
  }
};

const getNotes = async () => {
  const response = await axios({
    method: "get",
    url: "https://696f984ca06046ce61874476.mockapi.io/weather",
  });
  console.log(response.data);
  if (response.status == 200) {
    setNotes(response.data);
  }
};

const deleteNote = async (id) => {
  const response = await axios({
    method: "delete",
    url: `https://696f984ca06046ce61874476.mockapi.io/weather/${id}`,
  });
  if (response.status == 200) {
    getNotes();
    alert("Note deleted successfully");
  }
};

useEffect(() => {
  getNotes();
}, []);


    return(
        <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <h1 className="ms-5 ps-5 pt-5 pb-3 text-center text-success">Weather</h1>
            <div className="">
              <input
                type="text"
                onChange={(e) => setCity(e.target.value)}
                placeholder="City"
                className="col-6 ms-5 "
                value={city}
              />
              <input type="text" placeholder="Date"
              onChange={(e) => setDate(e.target.value)}
              className="col-4 mb-3 ms-5 mt-3"
              value={date}
              />
            </div>
  
            <button className="btn btn-success ms-5 mb-4  mt-3 col-2"  onClick={addNote}>
              Add Weather
            </button>
  
            {notes.length !== 0 && (
              <>
                <div className="row ">
                  {notes.map((note) => (
                    <div className="col-3 card mt-3 mb-3 ps-5 ms-5 pt-3 bg-secondary-subtle  ">
                      
                      <h2 className="text-center">{note.name}</h2>
                      <h3>Город: {note.city}</h3>
                      <p className="text-center">Температура: {note.temperature}</p>
                      <p>Погодные условия: {note.weathersConditions}</p>
                      <p>Влажность: {note.humidity}</p>
                      <p>Прогноз: {note.forecast}</p>
                      <p>Скорость Ветра: {note.windSpeed}</p>
                      <p>Дата: {note.date}</p>

                      <button
                        className="btn btn-danger mb-3 me-4"
                        onClick={() => deleteNote(note.id)}
                      >
                        Удалить
                      </button>
                      <button className="btn btn-info mb-4 me-4">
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
    )
}
export default Weather;