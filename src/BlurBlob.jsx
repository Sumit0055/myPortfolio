import React from 'react';
import PropTypes from 'prop-types';

const BlurBlob = ({ position, size }) => {
  const { top, left } = position;
  const { height, width } = size;

  return (
    <div
      className="absolute"
      style={{
        top: top,
        left: left,
        width: width,
        height: height,
        transform: 'translate(-50%, -50%)',
      }}
    >
      <div className="w-full h-full bg-[#b00000] rounded-full opacity-20 blur-3xl animate-blob"></div>
    </div>
  );
};

// Define prop type
BlurBlob.propTypes = {
  position: PropTypes.shape({
    top: PropTypes.string,
    left: PropTypes.string,
  }).isRequired,
  size: PropTypes.shape({
    height: PropTypes.string,
    width: PropTypes.string,
  }).isRequired,
};

export default BlurBlob;