import UserCard from "./components/UserCard";
import babbarpic from "./assets/babbar.jpeg";
import maharana from "./assets/Maharana_Pratap.jpg";
import prithviraj from "./assets/prithviraj.jpeg";

function App() {
  return (
    <>
      <div className="container">
        <UserCard name="love rana" image={babbarpic} desc="desc-1" style ={{"border-radius":"10px"}}/>
        <UserCard name="maha rana" image={maharana} desc="desc-2" />
        <UserCard name="prithviraj chouhan" image={prithviraj} desc="desc-3" />
      </div>
    </>
  );
}

export default App;
