export async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

export async function fetchBreeds() {
  return fetchJson("https://dogapi.dog/api/v2/breeds?page[size]=1000");
}

export async function fetchBreedById(id) {
  return fetchJson(`https://dogapi.dog/api/v2/breeds/${id}`);
}

export async function fetchFacts(limit = 3) {
  return fetchJson(`https://dogapi.dog/api/v2/facts?limit=${limit}`);
}

export async function fetchGroups() {
  return fetchJson("https://dogapi.dog/api/v2/groups");
}
