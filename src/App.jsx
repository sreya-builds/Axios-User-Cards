import axios from "axios";
import { useState } from "react";
import "./index.css";

function App() {
  const [allUsers, setAllUsers] = useState([]);

  const educations = ["B.Tech", "MCA", "MBA", "BCA", "B.Sc IT"];
  const professions = [
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Designer",
    "Full Stack Developer",
  ];
  const companies = ["Google", "Amazon", "TCS", "Infosys", "Wipro"];

  const randomItem = (arr) =>
    arr[Math.floor(Math.random() * arr.length)];

  async function getData() {
    const res = await axios.get(
      "https://randomuser.me/api/?results=20"
    );

    const finalData = res.data.results.map((user) => ({
      name: `${user.name.first} ${user.name.last}`,
      image: user.picture.large,
      place: `${user.location.city}, ${user.location.country}`,
      education: randomItem(educations),
      profession: randomItem(professions),
      company: randomItem(companies),
    }));

    setAllUsers(finalData);
  }

  return (
    <div className="app">
      <button className="btn" onClick={getData}>
        Get Data
      </button>

      <div className="card-container">
        {allUsers.map((user, index) => (
          <div className="card" key={index}>
            <img src={user.image} alt="user" />
            <h2>{user.name}</h2>
            <p><b>Place:</b> {user.place}</p>
            <p><b>Education:</b> {user.education}</p>
            <p><b>Profession:</b> {user.profession}</p>
            <p><b>Company:</b> {user.company}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
