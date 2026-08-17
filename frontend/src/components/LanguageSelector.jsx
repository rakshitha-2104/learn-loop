import { useState } from "react";

function LanguageSelector() {

  const languages = [
    { code: "en", name: "English" },
    { code: "kn", name: "ಕನ್ನಡ" },
    { code: "te", name: "తెలుగు" },
    { code: "ta", name: "தமிழ்" },
    { code: "hi", name: "हिन्दी" },
    { code: "ml", name: "മലയാളം" }
  ];

  const [language, setLanguage] = useState(
    localStorage.getItem("language") || "en"
  );

  const changeLanguage = (event) => {

    const selected = event.target.value;

    setLanguage(selected);

    localStorage.setItem(
      "language",
      selected
    );

    window.location.reload();
  };

  return (
    <select
      value={language}
      onChange={changeLanguage}
    >

      {languages.map((item) => (

        <option
          key={item.code}
          value={item.code}
        >
          {item.name}
        </option>

      ))}

    </select>
  );
}

export default LanguageSelector;