import React from 'react'
import './Header.css'

const Header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Order your favourite food here</h2>
        <p>
          Craving something delicious? We’ve got you covered. Explore a menu
          full of mouth-watering dishes made with love. From comfort food to
          spicy treats — there's something for everyone. Each bite is packed
          with flavor to lift your mood. Eat well, feel amazing, and enjoy food
          like never before!.
        </p>
        <button>View menu</button>
      </div>
    </div>
  );
}

export default Header