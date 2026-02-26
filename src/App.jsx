import { useEffect, useState } from "react";
import { Loading } from "./components/Loading";
import { ErrorMessage } from "./components/ErrorMessage";
import { UserData } from "./components/UserData";
import "./App.css";


function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Something went wrong!");
        const data = await res.json();
        setUsers(data);  
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <h1>User Bio</h1>
      <div className="container">
        {users.map((user) => (
          <UserData key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}

export default App;