import { useEffect, useState } from "react";
import "./Loader.css";

const words = [
  "Welcome",
  "مرحباً",
  "Bonjour",
  "Hola",
  "Hallo",
  "Ciao",
  "こんにちは",
  "안녕하세요",
  "你好",
  "Привет"
];

function Loader() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 300);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="loader">
      <h1>{words[index]}</h1>
    </div>
  );
}

export default Loader;