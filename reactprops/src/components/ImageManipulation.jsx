import React, { useState } from 'react';
import raj from './raj.jpg'; // Image is in the same folder as this component

function ImageManipulation() {
  // State variables for image dimensions
  const [imgHeight, setImgHeight] = useState(200);
  const [imgWidth, setImgWidth] = useState(300);

  // State variables for background color
  const [red, setRed] = useState(0);
  const [green, setGreen] = useState(0);
  const [blue, setBlue] = useState(0);

  // State variable for rotation angle
  const [imgAngle, setImgAngle] = useState(0);

  // Function to increase width
  function increaseRajWidth() {
    setImgWidth(imgWidth + 20);
  }

  // Function to change background color randomly
  function changeBgColor() {
    setRed(Math.floor(Math.random() * 255));
    setGreen(Math.floor(Math.random() * 255));
    setBlue(Math.floor(Math.random() * 255));
  }

  // Function to rotate image
  function imageRotate() {
    setImgAngle(imgAngle + 30);
  }

  return (
    <div style={{ border: '2px solid black', width: '420px', padding: '10px' }}>
      <h3>Image Manipulation</h3>

      {/* Image Display with dynamic background color */}
      <div
        style={{
          backgroundColor: `rgb(${red}, ${green}, ${blue})`,
          padding: '10px',
        }}
      >
        <img
          src={raj}
          alt="Sample"
          style={{
            height: `${imgHeight}px`,
            width: `${imgWidth}px`,
            transform: `rotate(${imgAngle}deg)`, // ✅ Apply rotation
            transition: 'transform 0.3s ease', // smooth rotation
          }}
        />
      </div>

      {/* Buttons */}
      <div style={{ marginTop: '10px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button onClick={() => setImgHeight(imgHeight + 20)}>Increase Height</button>
        <button onClick={increaseRajWidth}>Increase Width</button>
        <button onClick={changeBgColor}>Change Background Color</button>
        <button onClick={imageRotate}>Rotate Image</button> {/* ✅ Hooked up */}
      </div>

      {/* Show RGB values */}
      <div>
        <h2>Red color value: {red}</h2>
        <h2>Green color value: {green}</h2>
        <h2>Blue color value: {blue}</h2>
      </div>

      {/* Show current RGB value */}
      <div style={{ marginTop: '10px', fontWeight: 'bold' }}>
        Current Background: rgb({red}, {green}, {blue})
      </div>
    </div>
  );
}

export default ImageManipulation;
