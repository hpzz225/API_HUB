import { useState, useRef } from 'react';
import { useClickOutside } from '@/hooks/useClickOutSide';

interface CustomDropdownProps {
    trigger: React.ReactNode;
    children: React.ReactNode;
    className?: string;
    position?: 'left' | 'right';
}

const CustomDropdown = ({
    trigger,
    children,
    className = '',
    position = 'left',
}: CustomDropdownProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useClickOutside(dropdownRef, () => setIsOpen(false));

    return (
        <div ref={dropdownRef} className="relative">
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className="focus:outline-none"
            >
                {trigger}
            </button>
            {isOpen && (
                <div
                    className={`absolute mt-2 bg-white shadow-lg rounded-lg border border-gray-200 z-50 ${className} ${
                        position === 'right' ? 'right-0' : 'left-0'
                    }`}
                >
                    {children}
                </div>
            )}
        </div>
    );
};

export default CustomDropdown;
