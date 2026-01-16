import { useState } from "react";

export const FormDemoMultiSelect = () => {
  const [selectedEducations, setSelectedEducations] = useState([]);

  const printData = () => {
    console.log(selectedEducations.join(","));
  };

  return (
    <>
      Educations:
      <select
        multiple
        onChange={(e) =>
          setSelectedEducations(
            [...e.target.selectedOptions].map((option) => option.value)
          )
        }
      >
        <option value="BE">BE</option>
        <option value="ME">ME</option>
        <option value="BTECH">BTECH</option>
        <option value="MTECH">MTECH</option>
      </select>
      <br />
      <button onClick={printData}>Print Data</button>
    </>
  );
};
