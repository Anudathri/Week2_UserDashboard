import UserCard from "./components/UserCard";
import user from "./data/userData";
import "./App.css";

function App() {
  return (
    <div className="dashboard">
      <h1>User Information Dashboard</h1>
      <UserCard user={user} />
    </div>
  );
}

export default App;
