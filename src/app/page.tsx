import Image from "next/image";
import "./globals.css";

export default function Home() {
  return (
    <body>


      <nav className="nav">
        <ul>
          <li><a href="/">HOME</a></li>
          <li><a href="/series">SERIES</a></li>
          <li><a href="/aniver">PERDAS</a></li>
          <li><a href="/vida">ATORES</a></li>
        </ul>
      </nav>

      <div className="oi">
        <img src="https://media.gazetadopovo.com.br/vozes/2011/11/the-walking-dead-cast-photo-28815766.jpg" alt="" />
      </div>

      <div className="makingoff">

        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnGPYY1_8f9sxq-Z04jU86Fym9G-2MgQW1qA&s" alt="" />
        <img src="https://images.amcnetworks.com/amctv.com.br/wp-content/uploads/2024/05/MicrosoftTeams-image-7.jpg" alt="" />
        <img src="https://i.redd.it/poster-i-created-for-the-rick-and-michonne-spinoff-v0-qyvbsbv7ynba1.jpg?width=5400&format=pjpg&auto=webp&s=90a576238be4a713c18677303db855861ae41ebc" alt="" />
      </div>
    </body>
  );
}

