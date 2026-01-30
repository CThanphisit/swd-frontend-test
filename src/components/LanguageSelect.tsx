"use client";

import { Select } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage } from "@/store/languageSlice";
import { RootState } from "@/store";
import i18n from "i18next";

export default function LanguageSelect() {
  const dispatch = useDispatch();
  const lang = useSelector((state: RootState) => state.language.lang);

  const handleChange = (value: "en" | "th") => {
    dispatch(setLanguage(value));
    i18n.changeLanguage(value);
  };

  return (
    <Select
      value={lang}
      style={{ width: 120 }}
      onChange={handleChange}
      options={[
        { value: "en", label: "EN" },
        { value: "th", label: "TH" },
      ]}
    />
  );
}
