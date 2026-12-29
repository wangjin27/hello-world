const list = document.querySelector("#repository-list");
const status = document.querySelector("#status");

function renderRepositories(repositories) {
  list.replaceChildren();

  for (const repository of repositories) {
    const item = document.createElement("li");
    item.className = "repository-card";

    const link = document.createElement("a");
    link.href = repository.url;
    link.textContent = `${repository.owner}/${repository.name}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const description = document.createElement("p");
    description.textContent = repository.description;

    const language = document.createElement("span");
    language.className = "repository-language";
    language.textContent = repository.language;

    item.append(link, description, language);
    list.append(item);
  }
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a JSON array");
    }

    renderRepositories(repositories);
    status.textContent = repositories.length
      ? `${repositories.length} repositories`
      : "No repositories to show yet.";
  } catch (error) {
    status.textContent = "Repositories could not be loaded. Please try again later.";
    console.error("Failed to load starred repositories:", error);
  }
}

loadRepositories();
