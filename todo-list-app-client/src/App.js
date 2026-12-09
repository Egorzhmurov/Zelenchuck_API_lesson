import { useState } from 'react';
import RegisterUser from './pages/RegisterUser';
import Login from './pages/Login';
import TodoList from './pages/TodoList';
import CreateNewTodoItem from './pages/CreateNewTodoItem';

function App() {
  const [token, setToken] = useState(null);

  return (
    <div className="App">
      <RegisterUser/>
      <Login setToken={setToken}/>
      <hr />
      {token !== null ? <p>JWT Token: {token}</p> : null}
      <TodoList token={token}/>
      <CreateNewTodoItem token={token}/>
    </div>
  );
}

export default App;
