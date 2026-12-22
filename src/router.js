import HomePage from "./pages/home.js";
import LoginPage from "./pages/login.js";
import RegisterPage from "./pages/register.js";
import ListingPage from "./pages/listing.js";
import ProfilePage from "./pages/profile.js";
import CreateListingPage from "./pages/createListing.js";
import { isAuthenticated } from "./api/auth.js";

const routes = [
  { pattern: /^\/$/, render: HomePage, public: true },
  { pattern: /^\/login$/, render: LoginPage, public: true },
  { pattern: /^\/register$/, render: RegisterPage, public: true },
  { pattern: /^\/createListing$/, render: CreateListingPage, public: false },
  {
    pattern: /^\/auctions\/listings\/([^/]+)$/,
    render: ListingPage,
    public: true,
  },
  {
    pattern: /^\/auction\/profiles\/([^/]+)$/,
    render: ProfilePage,
    public: false,
  },
];

function getPath() {
  const hashPath = window.location.hash.slice(1) || "/";
  const path = hashPath.split("?")[0];

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return normalizedPath.replace(/\/+$/, "") || "/";
}

export async function renderRoute() {
  const path = getPath();
  const route = routes.find(({ pattern }) => pattern.test(path));

  if (route) {
    if (route?.public === false && !isAuthenticated()) {
      window.location.hash = "#/login";
      return { content: LoginPage() };
    }
    const match = path.match(route.pattern);
    return {
      content: await route.render(match),
    };
  }

  return {
    content: /*HTML*/ `
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
    `,
  };
}

export function startRouter(onRouteChange) {
  window.addEventListener("hashchange", onRouteChange);
  onRouteChange();
}
