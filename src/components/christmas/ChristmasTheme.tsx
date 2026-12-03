import React from 'react';
import Snowfall from './Snowfall';
import SantaSleigh from './SantaSleigh';

// Active Dec 1 – Jan 5. Set FORCE = true to test any time of year.
const FORCE = false;

const isChristmasSeason = () => {
  const d = new Date();
  return d.getMonth() === 11 || (d.getMonth() === 0 && d.getDate() <= 5);
};

const ChristmasTheme: React.FC = () => {
  if (!FORCE && !isChristmasSeason()) return null;
  return (
    <>
      <Snowfall />
      <SantaSleigh />
      
    </>
  );
};

export default ChristmasTheme;