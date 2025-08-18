import Tags from '../mocks/Tags.mock';

export async function getTags() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve(Tags);
    }, 250);
  });
}
