import React from 'react';
import { TruckIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <div className="bg-emerald-800 text-white p-3 flex items-center shadow-md sticky top-0 z-10">
      <div className="relative">
        <div className="w-12 h-12 rounded-full bg-emerald-600 flex items-center justify-center">
          <TruckIcon className="w-8 h-8 text-white"/>
        </div>
      </div>
      <div className="mr-4">
        <h1 className="font-bold text-lg">ابناء عبود للنقل البحري والجوي</h1>
        <p className="text-sm text-gray-200">متصل الآن</p>
      </div>
    </div>
  );
};