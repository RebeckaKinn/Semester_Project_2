// searcListings from api listings.js
// takes query param (page and limit)

export function getListingFilters() {
  const queryString = window.location.hash.split("?")[1] || "";
  const params = new URLSearchParams(queryString);

  return {
    query: params.get("q")?.trim() || "",
    tag: params.get("tag")?.trim() || "",
    activeOnly: params.get("active") === "true",
  };
}

export function updateListingFilterQuery(filters) {
  const [path] = window.location.hash.slice(1).split("?");
  const params = new URLSearchParams(
    window.location.hash.split("?")[1] || "",
  );

  if (filters.query) params.set("q", filters.query);
  else params.delete("q");

  if (filters.tag) params.set("tag", filters.tag);
  else params.delete("tag");

  if (filters.activeOnly) params.set("active", "true");
  else params.delete("active");

  const query = params.toString();
  const hash = `${path || "/"}${query ? `?${query}` : ""}`;
  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}#${hash}`,
  );
}
