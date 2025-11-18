import React from 'react';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ children, ...props }) => {
    return (
        <button {...props} className="secureme-button">
            {children}
        </button>
    );
};

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = ({ ...props }) => {
    return (
        <input {...props} className="secureme-input" />
    );
};

export const Card: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    return (
        <div className="secureme-card">
            <h3>{title}</h3>
            <div>{children}</div>
        </div>
    );
};