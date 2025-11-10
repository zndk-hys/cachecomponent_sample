async function getJoke() {
  'use cache'
  
  const response = await fetch('https://api.chucknorris.io/jokes/random');
  const json = await response.json();

  return json.value;
}

async function getFreshJoke() {
  const response = await fetch('https://api.chucknorris.io/jokes/random');
  const json = await response.json();

  return json.value;
}

export default async function Page() {
  console.log('rendering page');

  const joke = await getJoke();
  console.log(`precious joke: ${joke}`);

  const freshJoke1 = await getFreshJoke();
  console.log(`fresh joke1: ${freshJoke1}`);

  const freshJoke2 = await getFreshJoke();
  console.log(`fresh joke2: ${freshJoke2}`);

  return (
    <div>
      I'm page
    </div>
  );
}
