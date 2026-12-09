import { useState } from 'react';
import postRequestHandler from '../../utils/postHandler';

const API_URL = 'http://localhost:8000/authentication/login';

function Login({ setToken }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const usernameHandler = (event) => setUsername(event.target.value);
  const passwordHandler = (event) => setPassword(event.target.value);

  const formSubmitHandler = (event) => {
    event.preventDefault();
    if (username === '' || password === '') {
      alert("Username and password can't be empty");
      return;
    }

    postRequestHandler(API_URL, { username, password })
      .then((response) => {
        if (response.serverCodeStatus === 200) {
          alert(`Your JWT token: ${response.jsonData.token}`);
          setToken(response.jsonData.token);
        }
        if (response.serverCodeStatus === 401) {
          alert(`Server returned status 401: ${response.jsonData.message}`);
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <h2>Login Todo List Service</h2>
      <form onSubmit={formSubmitHandler}>
        <div>
          <label htmlFor="login-username">Username</label>
          <input id="login-username" type="text" placeholder="username here" value={username} onChange={usernameHandler}/>
        </div>
        <div>
          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" placeholder="password" value={password} onChange={passwordHandler}/>
        </div>
        <input type="submit" value="Submit"/>
      </form>
    </div>
  );
}

export default Login;
