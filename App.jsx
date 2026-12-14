import { useState } from "react";
import useLocalStorage from "./hooks/useLocalStorage.js";
import Home from "./pages/Home.jsx";
import Explore from "./pages/Explore.jsx";
import Login from "./pages/Login.jsx";
import Orders from "./pages/Orders.jsx";

// The app shell: header, which page is showing, login state and the theme toggle.
export default function App() {
  const [page, setPage] = useState("home"); // "home", "explore", "orders" or "login"
  const [search, setSearch] = useState({ query: "", type: "All" });
  const [user, setUser] = useLocalStorage("stayfinder-user", null); // stays logged in
  const [returnTo, setReturnTo] = useState("home");
  const [dark, setDark] = useState(false);

  const go = (nextPage, query = "", type = "All") => {
    setSearch({ query, type });
    setPage(nextPage);
    window.scrollTo(0, 0);
  };

  const requestLogin = (back) => { setReturnTo(back); go("login"); };
  const handleAuth = (u) => { setUser(u); go(returnTo); };
  const logout = () => { setUser(null); go("home"); };

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
  };

  return (
    <div className="wrap">
      <header>
        <button className="logo" onClick={() => go("home")}>StayFinder</button>
        <nav className="nav">
          <button className={"chip" + (page === "home" ? " on" : "")} onClick={() => go("home")}>Home</button>
          <button className={"chip" + (page === "explore" ? " on" : "")} onClick={() => go("explore")}>Explore</button>
          {user && (
            <button className={"chip" + (page === "orders" ? " on" : "")} onClick={() => go("orders")}>My orders</button>
          )}
        </nav>
        <div className="push account">
          {user ? (
            <>
              <span className="hello">Hi, {user.name.split(" ")[0]}</span>
              <button className="chip" onClick={logout}>Log out</button>
            </>
          ) : (
            <button className={"chip" + (page === "login" ? " on" : "")} onClick={() => requestLogin("home")}>Log in</button>
          )}
          <button className="chip" onClick={toggleTheme}>{dark ? "☀️ Light" : "🌙 Dark"}</button>
        </div>
      </header>

      {page === "home" && <Home onExplore={(query, type) => go("explore", query, type)} />}
      {page === "explore" && (
        // key makes React start a fresh Explore page whenever the search changes
        <Explore key={search.query + "|" + search.type} initialQuery={search.query} initialType={search.type}
          user={user} onLoginRequest={() => requestLogin("explore")} onViewOrders={() => go("orders")} />
      )}
      {page === "orders" && <Orders user={user} onBrowse={() => go("explore")} onLogin={() => requestLogin("orders")} />}
      {page === "login" && <Login onAuth={handleAuth} onBack={() => go(returnTo)} />}

      <footer className="sitefoot">StayFinder · a React learning project · demo data only</footer>
    </div>
  );
}
