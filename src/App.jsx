import './App.css'
import Name from "./Components/Name.jsx"
import Price from "./Components/Price.jsx"
import Description from "./Components/Description.jsx"
import Image from "./Components/Image.jsx"

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <div style={{
        border: "1px solid #ccc",
        padding: "20px",
        width: "300px",
        margin: "auto",
        borderRadius: "10px"
      }}>
        <Name />
        <Price />
        <Description />
        <Image />
      </div>
    </div>
  )
}

export default App

