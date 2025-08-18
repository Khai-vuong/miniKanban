import { users as u } from '../mocks/User.mock';

const users = u;

export async function getUsers() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(users);
    }, 350);
  });
}
