import React from 'react';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl border border-gray-200 shadow-lg w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-zinc-900 mb-2">{title}</h2>
        <div className="mb-8 text-gray-600">
          {children}
        </div>
        <div className="flex justify-end">
          <button onClick={onClose} className="btn-primary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
