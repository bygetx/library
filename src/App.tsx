// src/App.tsx
import React, { useEffect, useState } from "react";
import UploadFolder from "./components/UploadFolder";
import EditImages from "./components/EditImages";
import OutputPreview from "./components/OutputPreview";
import { useTranslation } from "react-i18next";

const getInitialState = (): string => {
  return localStorage.getItem("state") || "None";
};

const NavBar: React.FC<{
  state: string;
  setState: (state: string) => void;
  onChangeLanguage: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}> = ({ state, setState, onChangeLanguage }) => {
  return (
    <nav className="flex gap-4 p-2 bg-gray-200 rounded-md items-center">
      <button
        onClick={() => setState("None")}
        className="px-3 py-1 rounded-md bg-blue-500 text-white hover:bg-blue-600"
      >
        Upload Folder
      </button>
      <button
        onClick={() => state !== "None" && setState("Uploaded")}
        className={`px-3 py-1 rounded-md ${
          state !== "None"
            ? "bg-green-500 hover:bg-green-600 text-white"
            : "bg-gray-400 text-gray-700 cursor-not-allowed"
        }`}
        disabled={state === "None"}
      >
        Edit Images
      </button>
      <button
        onClick={() => state === "Edited" && setState("Edited")}
        className={`px-3 py-1 rounded-md ${
          state === "Edited"
            ? "bg-purple-500 hover:bg-purple-600 text-white"
            : "bg-gray-400 text-gray-700 cursor-not-allowed"
        }`}
        disabled={state !== "Edited"}
      >
        Output Preview
      </button>

      <select
        onChange={onChangeLanguage}
        className="ml-auto px-2 py-1 rounded-md bg-white border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        <option value="ar">AR</option>
        <option value="en">EN</option>
      </select>
    </nav>
  );
};

const App: React.FC = () => {
  const [state, setState] = useState<string>(getInitialState);

  useEffect(() => {
    localStorage.setItem("state", state);
  }, [state]);

  const { t, i18n } = useTranslation();
  const onClickChangeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const language = e.target.value;
    i18n.changeLanguage(language);
  };

  return (
    <div className="p-4">
      <NavBar
        state={state}
        setState={setState}
        onChangeLanguage={onClickChangeLanguage}
      />
      <h1 className="text-center mt-4">{t("title")}</h1>
      <div className="mt-4">
        {state === "None" && <UploadFolder setState={setState} />}
        {state === "Uploaded" && <EditImages setState={setState} />}
        {state === "Edited" && <OutputPreview setState={setState} />}
      </div>
    </div>
  );
};

export default App;
