import { useState } from 'react';
import postRequestHandler from '../../utils/postHandler';

const API_URL = 'http://localhost:8000/authentication/register';

function RegisterUser() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');

  const usernameHandler = (event) => setUsername(event.target.value);
  const emailHandler = (event) => setEmail(event.target.value);
  const passwordHandler = (event) => setPassword(event.target.value);
  const password2Handler = (event) => setPassword2(event.target.value);

  const formSubmitHandler = (event) => {
    event.preventDefault();
    if (password === '') return;
    if (password !== password2) {
      alert('Passwords do not match');
      return;
    }

    postRequestHandler(API_URL, { username, email, password })
      .then((response) => {
        if (response.serverCodeStatus === 201) {
          alert(`Successfully created ${response.jsonData.username}. Able to login.`);
        }
        if (response.serverCodeStatus === 409) {
          alert(response.jsonData.message);
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <h2>Register User</h2>
      <form onSubmit={formSubmitHandler}>
        <div>
          <label htmlFor="reg-username">Username</label>
          <input id="reg-username" type="text" placeholder="username here" value={username} onChange={usernameHandler}/>
        </div>
        <div>
          <label htmlFor="reg-email">Email</label>
          <input id="reg-email" type="email" placeholder="email here" value={email} onChange={emailHandler}/>
        </div>
        <div>
          <label htmlFor="reg-password">Password</label>
          <input id="reg-password" type="password" placeholder="password" value={password} onChange={passwordHandler}/>
        </div>
        <div>
          <label htmlFor="reg-password2">Repeat Password</label>
          <input id="reg-password2" type="password" placeholder="repeat password" value={password2} onChange={password2Handler}/>
        </div>
        <input type="submit" value="Submit"/>
      </form>
    </div>
  );
}

export default RegisterUser;
