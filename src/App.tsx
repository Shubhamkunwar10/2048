import Header from "./layout/Header";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <div className="min-h-screen bg-amber-50 dark:bg-amber-950 w-full">
      <Header />
      <div className="pt-12">
      <HomePage />
      </div>
    </div>
  )
}

export default App;
