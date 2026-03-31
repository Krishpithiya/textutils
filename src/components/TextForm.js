import React, { useState } from "react";

export default function TextFrom(props) {
  const handleUpClick = () => {
    // console.log("Uppercase was clicked" + text);
    const newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to uppercase!", "success");
  };

  const handleLoClick = () => {
    const newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to lowercase!", "success");
  };

  const handleToClear = () =>{
    const newText = "";
    setText(newText);
    props.showAlert("Text Cleared!", "success");
  }

  const handleColour = (event) => {
    // console.log("value is = " + typeof(event.target.value));
    setTextColor(event.target.value);
    props.showAlert("Colour Changed!", "success");
  }

  const handleOnChange = (event) => {
    // console.log("On change");
    setText(event.target.value);
  };

  const [text, setText] = useState("");
  const [textColor, setTextColor] = useState("black"); 
  // setText("new text");
  return (
    <>
      <div className={`container container-fluid text-${props.mode === 'dark' ? 'light' : 'dark' }`}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            id="myBox"
            value={text}
            onChange={handleOnChange}
            rows="8"
            style={{color: textColor,backgroundColor: props.mode === 'dark' ? 'grey' : 'white'}}
          ></textarea>
          <button className={`btn btn-${props.mode === 'dark' ? 'light' : 'dark' } mx-1`} onClick={handleUpClick}>
            click to upperCase
          </button>
          <button className={`btn btn-${props.mode === 'dark' ? 'light' : 'dark' } mx-1`} onClick={handleLoClick}>
            Click to LowerCase
          </button>
          <button className={`btn btn-${props.mode === 'dark' ? 'light' : 'dark' } mx-1`} onClick={handleToClear}>
            Clear
          </button>

          <select onClick={handleColour} className={`btn btn-${props.mode === 'dark' ? 'light' : 'dark' } mx-1`}>
            <option value ="Black">Black</option>
            <option value ="Green">Green</option>
            <option value ="Yellow">Yellow</option>
            <option value ="Brown">Brown</option>
            <option value ="White">White</option>

          </select>
        </div>
      </div>
      <div className={`container container-fluid text-${props.mode === 'dark' ? 'light' : 'dark' } my-3`}>
        <h1>Text summary</h1>
        <p>{text.split(" ").length - 1} words and {text.length} charaters</p>
        <p>{0.008 * text.split(" ").length} Minutes read</p>
        <h2>Preview</h2>
        <p>{text}</p>
      </div>
    </>
  );
}
