import { useState } from 'react';

const API_URL = 'http://localhost:8000/todos';

async function postRequestHandler(url = '', data = {}, token = '') {
  const response = await fetch(url, {
    method: 'POST',
    mode: 'cors',
    cache: 'no-cache',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    redirect: 'follow',
    referrerPolicy: 'no-referrer',
    body: JSON.stringify(data),
  });
  const jsonData = await response.json();
  return { jsonData, ok: response.ok, serverCodeStatus: response.status };
}

function CreateNewTodoItem({ token }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  if (!token) return null;

  const titleHandler = (event) => setTitle(event.target.value);
  const descriptionHandler = (event) => setDescription(event.target.value);

  const formSubmitHandler = (event) => {
    event.preventDefault();
    if (title === '' || description === '') {
      alert("Title and description can't be empty");
      return;
    }

    postRequestHandler(API_URL, { title, description, completed: false }, token)
      .then((response) => {
        if (response.serverCodeStatus === 201) {
          alert(`Todo item with the title ${response.jsonData.title} was created (ID: ${response.jsonData.id})`);
          setTitle('');
          setDescription('');
        }
      })
      .catch((error) => console.error(error));
  };

  return (
    <div>
      <h2>Create New Todo Item</h2>
      <form onSubmit={formSubmitHandler}>
        <div>
          <label htmlFor="todo-title">Title</label>
          <input id="todo-title" type="text" placeholder="title here" value={title} onChange={titleHandler}/>
        </div>
        <div>
          <label htmlFor="todo-description">Description</label>
          <input id="todo-description" type="text" placeholder="description here" value={description} onChange={descriptionHandler}/>
        </div>
        <input type="submit" value="Submit"/>
      </form>
      <hr/>
    </div>
  );
}

export default CreateNewTodoItem;
