import React, { useState } from 'react';

export default function Textform(props) {
  const [text, setText] = useState('');

  const UpperCase = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to UpperCase!", "success");
  };

  const LowerCase = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to LowerCase!", "success");
  };

  const ClearCase = () => {
    setText('');
    props.showAlert("Text Cleared!", "success");
  };

  const RemoveExtra = () => {
    let newText = text.split(/\s+/).join(" ");
    setText(newText.trim());
    props.showAlert("Extra spaces removed!", "success");
  };

  const handleonchange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
    <p>Home Page</p>
    <div
      className="container d-flex flex-column align-items-center"
      style={{ color: props.mode === 'dark' ? 'white' : 'black', minHeight: '100vh' }}>
      <h3 className="mt-2 ">Textarea</h3>

      <div className=" w-100">
        <label htmlFor="myBox" className="form-label"></label>
        <textarea
          className="form-control"
          value={text}
          onChange={handleonchange}
          style={{
            backgroundColor: props.mode === 'dark' ? '#13466e' : 'white',
            color: props.mode === 'dark' ? 'white' : 'black'
          }}
          id="myBox"
          rows="4"
        ></textarea>
      </div>

      <div className="my-3 d-flex gap-2 ">
        <button className="btn btn-primary" onClick={UpperCase}>UpperCase</button>
        <button className="btn btn-primary" onClick={LowerCase}>LowerCase</button>
        <button className="btn btn-primary" onClick={ClearCase}>Clear</button>
        <button className="btn btn-primary" onClick={RemoveExtra}>Remove Extra Space</button>
        
      </div>

      <div className="mt-4 text-center">
        <h3>Your Text Summary</h3>
         <p>{text.trim().split(" ").filter((element)=>{ return element.length !==0}).length} Words & {text.length} Characters</p>
      </div>

      <div className="mt-2 text-center">
        <h3>Time to Read Text</h3>
        <p>{(0.008 * text.split(" ").filter((element)=>{ return element.length !==0}).length).toFixed(2)} Minutes</p>
      </div>
    </div>
    </>
  );
}

