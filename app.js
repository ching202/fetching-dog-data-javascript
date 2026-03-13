import { fetchBreeds, fetchBreedById, fetchFacts, fetchGroups } from "./api.js";
import {
  normalizeBreeds,
  normalizeBreedDetails,
  normalizeFacts,
  normalizeGroups
} from "./utils.js";

const breedList = document.getElementById("breedList");
const breedDetails = document.getElementById("breedDetails");
const factsList = document.getElementById("factsList");
const groupsList = document.getElementById("groupsList");
const statusMessage = document.getElementById("statusMessage");

const loadBreedsBtn = document.getElementById("loadBreedsBtn");
const loadFactsBtn = document.getElementById("loadFactsBtn");
const loadGroupsBtn = document.getElementById("loadGroupsBtn");

function renderError(element, message) {
  element.innerHTML = `<li class="error">${message}</li>`;
}

function renderBreedDetails(details) {
  breedDetails.innerHTML = `
    <h3>${details.name}</h3>
    <p><strong>Description:</strong> ${details.description}</p>
    <p><strong>Life Span:</strong> ${details.life}</p>
    <p><strong>Male Weight:</strong> ${details.maleWeight}</p>
    <p><strong>Female Weight:</strong> ${details.femaleWeight}</p>
    <p><strong>Hypoallergenic:</strong> ${details.hypoallergenic}</p>
  `;
}

async function handleBreedClick(id) {
  try {
    breedDetails.innerHTML = "<p>Loading breed details...</p>";
    const payload = await fetchBreedById(id);
    const details = normalizeBreedDetails(payload);
    renderBreedDetails(details);
  } catch (error) {
    breedDetails.innerHTML = `<p class="error">${error.message}</p>`;
  }
}

async function loadBreeds() {
  try {
    statusMessage.textContent = "Loading breeds...";
    breedList.innerHTML = "";
    const payload = await fetchBreeds();
    const breeds = normalizeBreeds(payload);

    statusMessage.textContent = `Loaded ${breeds.length} breeds. Click one to view details.`;

    breeds.forEach((breed) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.className = "breed-button";
      button.textContent = breed.name;
      button.addEventListener("click", () => handleBreedClick(breed.id));
      li.appendChild(button);
      breedList.appendChild(li);
    });
  } catch (error) {
    statusMessage.textContent = "";
    renderError(breedList, error.message);
  }
}

async function loadFacts() {
  try {
    factsList.innerHTML = "";
    const payload = await fetchFacts(3);
    const facts = normalizeFacts(payload);

    facts.forEach((fact) => {
      const li = document.createElement("li");
      li.textContent = fact;
      factsList.appendChild(li);
    });
  } catch (error) {
    renderError(factsList, error.message);
  }
}

async function loadGroups() {
  try {
    groupsList.innerHTML = "";
    const payload = await fetchGroups();
    const groups = normalizeGroups(payload);

    groups.forEach((group) => {
      const li = document.createElement("li");
      li.textContent = `${group.name} (${group.breedCount} breeds)`;
      groupsList.appendChild(li);
    });
  } catch (error) {
    renderError(groupsList, error.message);
  }
}

loadBreedsBtn.addEventListener("click", loadBreeds);
loadFactsBtn.addEventListener("click", loadFacts);
loadGroupsBtn.addEventListener("click", loadGroups);
