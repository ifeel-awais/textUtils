import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("Enter the text here");

  const handleOnChange = (event) => {
    console.log("on change");
    setText(event.target.value);
  };

  const handleupClick = () => {
    setText("you have clicked the button");
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to Uppercase!", "success");
  };
  const handlelowClick = () => {
    setText("you have clicked the button");
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to Lowercase!", "success");
  };
  const handleClearClick = () => {
    setText("you have clicked the button");
    let newText = "";
    setText(newText);
    props.showAlert("Text Cleared!", "success");
  };
  const extraSpaces = () => {
    let newText = text.split(/[ ]+/);
    setText(newText.join(" "));
    props.showAlert("Extra spaces removed!", "success");
  };
  const copyText = () => {
    navigator.clipboard.writeText(text);
    props.showAlert("Text Copied to Clipboard!", "success");
  };

  return (
    <>
      <div
        className="container"
        style={{
          color: props.mode === `dark` ? `white` : `black`,
        }}
      >
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            value={text}
            onChange={handleOnChange}
            id="myBox"
            rows="9"
            style={{
              backgroundColor: props.mode === `dark` ? `grey` : `white`,
              color: props.mode === `dark` ? `white` : `black`,
            }}
          ></textarea>
        </div>
        <button className="btn btn-primary mx-3" onClick={handleupClick}>
          Convert to Uppercase
        </button>
        <button className="btn btn-primary mx-3" onClick={handlelowClick}>
          Convert to Lowercase
        </button>
        <button className="btn btn-primary mx-3" onClick={handleClearClick}>
          Clear Text
        </button>
        <button className="btn btn-primary mx-3" onClick={copyText}>
          Copy Text
        </button>
        <button className="btn btn-primary mx-3" onClick={extraSpaces}>
          Remove Extra Spaces
        </button>
      </div>
      <div
        className="container my-3"
        style={{
          color: props.mode === `dark` ? `white` : `black`,
        }}
      >
        <h2>Text Summary</h2>
        <p>
          {text.trim() === "" ? 0 : text.trim().split(/\s+/).length} words and{" "}
          {text.length} characters
        </p>
        <p> {0.008 * text.split(" ").length} Mins to read</p>
        <h2>Preview</h2>
        <p>
          {text.length > 0 ? text : "Enter text in the textbox to preview here"}
        </p>
      </div>
    </>
  );
}
