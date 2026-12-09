import { useState, useEffect } from 'react';

const MAIN_URL = 'http://localhost:8000';

async function getRequestHandler(url = '', jwtToken = '') {
  const response = await fetch(url, {
    method: 'GET',
    mode: 'cors',
    cache: 'no-cache',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${jwtToken}`,
    },
    redirect: 'follow',
    referrerPolicy: 'no-referrer',
  });
  const jsonData = await response.json();
  return { jsonData, ok: response.ok, serverCodeStatus: response.status };
}

function TodoList({ token }) {
  const [todoItems, setTodoItems] = useState([]);

  useEffect(() => {
    if (token) {
      const getAllTodoItemsForCurrentUserByJwt = async () => {
        try {
          const response = await getRequestHandler(`${MAIN_URL}/todos`, token);
          if (response.serverCodeStatus === 200) {
            setTodoItems(response.jsonData.todos || []);
          }
        } catch (error) {
          console.error(error.message);
        }
      };
      getAllTodoItemsForCurrentUserByJwt();
    }
  }, [token]);

  if (!token) return null;

  return (
    <div>
      <h2>My Todo List</h2>
      {todoItems.length > 0 ? (
        <ul>
          {todoItems.map((t) => <li key={t.id}>{t.title}</li>)}
        </ul>
      ) : (
        <p>You have not any todo items</p>
      )}
      <hr/>
    </div>
  );
}

export default TodoList;
