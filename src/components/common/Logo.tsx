import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = 'h-32 w-auto' }) => {
  return (
    <img
      src="/images/logo2final1.jpg"
      alt="LayerUp Logo"
      className={`${className} rounded bg-white shadow-md`}
    />
  );
};

export default Logo;
