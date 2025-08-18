import React from "react";
export default function About(props){
  let myStyle={
    color:props.mode ==='dark'?'black':'rgb(120, 88, 88);', backgroundColor:props.mode ==='dark'?'rgb(120, 88, 88);':'white', border:'2px solid ', borderColor:props.mode ==='dark'?'rgb(120, 88, 88);':'white'
  }
    return(
     
        <div className="container">
           <p style={{ color: props.mode === 'dark' ? 'black' : 'rgb(120, 88, 88);' }}>About Us</p>
            <div className="accordion accordion-flush" id="accordionFlushExample">
  <div className="accordion-item" style={myStyle} >
    <h2 className="accordion-header">
      <button className="accordion-button collapsed"style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseOne" aria-expanded="false" aria-controls="flush-collapseOne">
       <strong> Analyze Your text</strong>
      </button>
    </h2>
    <div id="flush-collapseOne" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body"style={myStyle}>It gives you a way to analyze your text quickly and efficiently.<br/>
        Be it word count,Character count.
      </div>
    </div>
  </div>
  <div className="accordion-item" style={myStyle}>
    <h2 className="accordion-header">
      <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapseTwo" aria-expanded="false" aria-controls="flush-collapseTwo">
        <strong>Free to use</strong>
      </button>
    </h2>
    <div id="flush-collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionFlushExample">
      <div className="accordion-body" style={myStyle}>It is a free character counter tool that provides instant character count & word count statistics for a given text. It reports the number of words and characters.</div>
    </div>
  </div>
</div>
</div>
    )
}