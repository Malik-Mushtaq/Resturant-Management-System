import React from 'react'

const Cards = ({ name, email, uid }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
      <p className="text-sm text-gray-500 mt-1">{email}</p>
      {/* Display the UID */}
      <p className="text-xs text-gray-400 mt-2 break-words">
        <span className="font-semibold text-gray-600">UID:</span> {uid}
      </p>
    </div>
  );
};

export default Cards