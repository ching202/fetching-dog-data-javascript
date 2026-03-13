export function normalizeBreeds(payload) {
  if (!payload || !Array.isArray(payload.data)) {
    return [];
  }

  return payload.data.map((item) => ({
    id: item.id,
    name: item.attributes?.name || "Unknown breed"
  }));
}

export function normalizeBreedDetails(payload) {
  const attributes = payload?.data?.attributes || {};

  return {
    name: attributes.name || "Unknown breed",
    description: attributes.description || "No description available.",
    life: attributes.life
      ? `${attributes.life.min ?? "?"}-${attributes.life.max ?? "?"} years`
      : "Unknown",
    maleWeight: attributes.male_weight
      ? `${attributes.male_weight.min ?? "?"}-${attributes.male_weight.max ?? "?"} lbs`
      : "Unknown",
    femaleWeight: attributes.female_weight
      ? `${attributes.female_weight.min ?? "?"}-${attributes.female_weight.max ?? "?"} lbs`
      : "Unknown",
    hypoallergenic: typeof attributes.hypoallergenic === "boolean"
      ? (attributes.hypoallergenic ? "Yes" : "No")
      : "Unknown"
  };
}

export function normalizeFacts(payload) {
  if (!payload || !Array.isArray(payload.data)) {
    return [];
  }

  return payload.data.map((item) => item.attributes?.body || "No fact available.");
}

export function normalizeGroups(payload) {
  if (!payload || !Array.isArray(payload.data)) {
    return [];
  }

  return payload.data.map((group) => ({
    id: group.id,
    name: group.attributes?.name || "Unknown group",
    breedCount: group.relationships?.breeds?.data?.length ?? 0
  }));
}
