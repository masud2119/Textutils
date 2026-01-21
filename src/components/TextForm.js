import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("");

  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert("Converted to UpperCase")
  };

  const handleLoClick = () => {
    setText(text.toLowerCase());
     props.showAlert("Converted to LowerCase" , "succes")
  };

  const handleClearClick = () => {
    setText("");
     props.showAlert("All Clear" , "success")
  };

  const handleOnChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      {/* MAIN TEXT AREA */}
      <div
        className="container"
        style={{
          color: props.mode === "dark" ? "white" : "#212529",
        }}
      >
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            rows="8"
            style={{
              backgroundColor: props.mode === "dark" ? "#042743" : "white",
              color: props.mode === "dark" ? "white" : "#212529",
            }}
          ></textarea>
        </div>

        <button className="btn btn-primary mx-1" onClick={handleUpClick}>
          Convert to Uppercase
        </button>

        <button className="btn btn-primary mx-1" onClick={handleLoClick}>
          Convert to LowerCase
        </button>

        <button className="btn btn-primary mx-1" onClick={handleClearClick}>
          Clear all
        </button>
      </div>

      {/* SUMMARY SECTION */}
      <div
        className="container my-3"
        style={{
          color: props.mode === "dark" ? "white" : "#212529",
        }}
      >
        <h2>Your text summary</h2>

        <p>
          {text.split(/\s+/).filter((word) => word.length !== 0).length} words and{" "}
          {text.length} characters
        </p>

        <h2>Minutes to read</h2>
        <p>
          {0.008 *
            text.split(/\s+/).filter((word) => word.length !== 0).length}{" "}
          Minutes read
        </p>

        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Enter something to preview"}</p>
      </div>
    </>
  );
}
