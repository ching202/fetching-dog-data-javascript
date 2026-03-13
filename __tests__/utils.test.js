const {
  normalizeBreeds,
  normalizeBreedDetails,
  normalizeFacts,
  normalizeGroups
} = require("../utils.testable.cjs");

describe("Dog data utility functions", () => {
  test("normalizeBreeds returns breed names and ids", () => {
    const payload = {
      data: [
        { id: "1", attributes: { name: "Beagle" } },
        { id: "2", attributes: { name: "Pug" } }
      ]
    };

    expect(normalizeBreeds(payload)).toEqual([
      { id: "1", name: "Beagle" },
      { id: "2", name: "Pug" }
    ]);
  });

  test("normalizeFacts returns list of fact strings", () => {
    const payload = {
      data: [
        { attributes: { body: "Dogs have three eyelids." } },
        { attributes: { body: "Puppies are born blind." } }
      ]
    };

    expect(normalizeFacts(payload)).toEqual([
      "Dogs have three eyelids.",
      "Puppies are born blind."
    ]);
  });

  test("normalizeGroups returns group names and breed counts", () => {
    const payload = {
      data: [
        {
          id: "g1",
          attributes: { name: "Sporting" },
          relationships: { breeds: { data: [{ id: "1" }, { id: "2" }] } }
        }
      ]
    };

    expect(normalizeGroups(payload)).toEqual([
      { id: "g1", name: "Sporting", breedCount: 2 }
    ]);
  });

  test("normalizeBreeds returns empty array for invalid payload", () => {
    expect(normalizeBreeds(null)).toEqual([]);
  });

  test("normalizeBreedDetails uses fallback values when data is missing", () => {
    expect(normalizeBreedDetails({})).toEqual({
      name: "Unknown breed",
      description: "No description available.",
      life: "Unknown",
      maleWeight: "Unknown",
      femaleWeight: "Unknown",
      hypoallergenic: "Unknown"
    });
  });

  test("normalizeFacts returns empty array for invalid payload", () => {
    expect(normalizeFacts({ nope: true })).toEqual([]);
  });
});
