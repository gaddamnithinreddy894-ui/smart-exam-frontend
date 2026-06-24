
import AppRoutes from "./routes/AppRoutes"

function App() {
  const darkMode =
  localStorage.getItem("darkMode") === "true"
  

  return (
    
    <AppRoutes />
  )
}

export default App

