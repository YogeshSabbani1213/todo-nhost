export const GET_TODOS = `
query {
  todos {
    id
    title
    is_completed
  }
}
`;

export const ADD_TODOS = `
mutation ($title: String!) {
  insert_todos(objects: { title: $title, is_completed: false }) {
    returning {
      id
      title
      is_completed
    }
  }
}
`;

export const DELETE_TODOS = `
mutation ($id: uuid!) {
  delete_todos_by_pk(id: $id) {
    id
  }
}
`;