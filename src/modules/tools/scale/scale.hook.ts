import { useEffect, useState } from "react";
import { Category } from "./scale.type";
import { UNITS, getConvertedScaleValue } from "./scale.util";

export function useScaleModule() {
  const [category, setCategory] = useState<Category>("length");
  const [fromUnit, setFromUnit] = useState("m");
  const [toUnit, setToUnit] = useState("km");
  const [inputValue, setInputValue] = useState("1");
  const [activeSide, setActiveSide] = useState<"from" | "to">("from");
  const [showSelector, setShowSelector] = useState<{
    visible: boolean;
    side: "from" | "to";
  }>({
    visible: false,
    side: "from",
  });

  useEffect(() => {
    const list = UNITS[category];
    setFromUnit(list[0].code);
    setToUnit(list[1]?.code || list[0].code);
    setInputValue("1");
    setActiveSide("from");
  }, [category]);

  const displayFromValue =
    activeSide === "from"
      ? inputValue
      : getConvertedScaleValue(
          inputValue,
          fromUnit,
          toUnit,
          activeSide,
          category,
        );
  const displayToValue =
    activeSide === "to"
      ? inputValue
      : getConvertedScaleValue(
          inputValue,
          fromUnit,
          toUnit,
          activeSide,
          category,
        );

  const handleKeyPress = (char: string) => {
    setInputValue((prev) => {
      if (prev === "0" && char !== ".") return char;
      if (prev === "-0" && char !== ".") return "-" + char;
      if (char === "." && prev.includes(".")) return prev;
      return prev + char;
    });
  };

  const handleBackspace = () => {
    setInputValue((prev) => {
      if (prev.length <= 1 || (prev.length === 2 && prev.startsWith("-")))
        return "0";
      return prev.slice(0, -1);
    });
  };

  const handleClear = () => {
    setInputValue("0");
  };

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
    if (activeSide === "from") {
      setInputValue(displayToValue);
    } else {
      setInputValue(displayFromValue);
    }
  };

  const toggleNegative = () => {
    if (category !== "temperature") return;
    setInputValue((prev) => {
      if (prev.startsWith("-")) {
        return prev.slice(1);
      } else {
        return prev === "0" ? "-0" : "-" + prev;
      }
    });
  };

  const openPicker = (side: "from" | "to") => {
    setShowSelector({ visible: true, side });
  };

  const selectUnit = (code: string) => {
    if (showSelector.side === "from") {
      if (code === toUnit) {
        handleSwap();
      } else {
        setFromUnit(code);
      }
    } else {
      if (code === fromUnit) {
        handleSwap();
      } else {
        setToUnit(code);
      }
    }
    setShowSelector({ visible: false, side: "from" });
  };

  return {
    category,
    setCategory,
    fromUnit,
    toUnit,
    inputValue,
    activeSide,
    setActiveSide,
    showSelector,
    setShowSelector,
    displayFromValue,
    displayToValue,
    handleKeyPress,
    handleBackspace,
    handleClear,
    handleSwap,
    toggleNegative,
    openPicker,
    selectUnit,
  };
}
