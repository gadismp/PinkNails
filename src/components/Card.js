import React from 'react';
import PropTypes from 'prop-types';

function Card({ title, description, imageUrl, children, onButtonClick }) {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      margin: '10px',
      width: '300px',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      {imageUrl && (
        <img
          src={imageUrl}
          alt={title}
          style={{
            width: '100%',
            height: '200px',
            objectFit: 'cover',
            borderRadius: '4px'
          }}
        />
      )}

      <h3>{title}</h3>
      <p>{description}</p>

      {/* Children content */}
      <div style={{ marginTop: '15px' }}>
        {children}
      </div>

      <button
        onClick={onButtonClick}
        style={{
          padding: '8px 16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          marginTop: '10px'
        }}
      >
        Learn More
      </button>
    </div>
  );
}

// 🔍 PropTypes validation
Card.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string,
  imageUrl: PropTypes.string,
  children: PropTypes.node,
  onButtonClick: PropTypes.func
};

// ⚡ Default props
Card.defaultProps = {
  description: 'No description provided',
  onButtonClick: () => console.log('Button clicked!')
};

export default Card;
