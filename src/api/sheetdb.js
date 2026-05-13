const ENDPOINT = 'https://sheetdb.io/api/v1/lv9g3qyvhvo7x';

export const getItems = () => fetch(ENDPOINT).then(res => res.json());

export const addItem = (item) => 
  fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify([item])
  });

export const updateItem = (id, data) => 
  fetch(`${ENDPOINT}/id/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });