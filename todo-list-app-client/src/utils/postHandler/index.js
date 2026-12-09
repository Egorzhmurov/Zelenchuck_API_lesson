async function postRequestHandler(url = '', data = {}) {
  const response = await fetch(url, {
    method: 'POST',
    mode: 'cors',
    cache: 'no-cache',
    credentials: 'same-origin',
    headers: {
      'Content-Type': 'application/json',
    },
    redirect: 'follow',
    referrerPolicy: 'no-referrer',
    body: JSON.stringify(data),
  });

  const jsonData = await response.json();

  return {
    jsonData,
    ok: response.ok,
    serverCodeStatus: response.status,
  };
}

export default postRequestHandler;
