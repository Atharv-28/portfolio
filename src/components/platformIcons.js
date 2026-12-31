import React from "react";
import { FaAndroid, FaGlobe, FaLaptopCode, FaMicrochip } from "react-icons/fa";

const PlatformIcons = ({ platform }) => {
  if (platform.includes("Website") && platform.includes("Android")) {
    return (
      <>
        <FaGlobe aria-label="Website" title="Website" />
        <FaAndroid aria-label="Android app" title="Android app" />
      </>
    );
  }

  if (platform.includes("Android") && platform.includes("IoT")) {
    return (
      <>
        <FaAndroid aria-label="Android app" title="Android app" />
        <FaMicrochip aria-label="Internet of Things" title="Internet of Things" />
      </>
    );
  }

  if (platform.includes("Android")) {
    return <FaAndroid aria-label="Android app" title="Android app" />;
  }

  if (platform.includes("Website")) {
    return <FaGlobe aria-label="Website" title="Website" />;
  }

  if (platform.includes("IoT")) {
    return <FaMicrochip aria-label="Internet of Things" title="Internet of Things" />;
  }

  return <FaLaptopCode aria-label="Application" title="Application" />;
};

export default PlatformIcons;
