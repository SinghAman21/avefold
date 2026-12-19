import { useLayoutEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import Dots from "@/components/profile/Dots";
import ProfileBadge from "@/components/profile/ProfileBadge";
import { profile } from "@/content/profile";
import "./App.css";

function App() {
  const [dark, setDark] = useState(
    () =>
      localStorage.getItem("theme") === "dark" ||
      (localStorage.getItem("theme") === null &&
        matchMedia("(prefers-color-scheme: dark)").matches),
  );
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", dark ? "#111715" : "#f1ebe6");
  }, [dark]);

  return (
    <>
      <header>
        <p>
          {profile.name} <span>/</span> Profile
        </p>
        <Button
          variant="outline"
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={() => {
            localStorage.setItem("theme", dark ? "light" : "dark");
            setDark(!dark);
          }}
        >
          {dark ? <Sun /> : <Moon />} {dark ? "Light mode" : "Dark mode"}
        </Button>
      </header>
      <main>
        <ProfileBadge profile={profile} />
      </main>
      <Dots dark={dark} />
    </>
  );
}

export default App;
