import React from 'react';
import type { Technology } from '../types';
import { X, Layers } from 'lucide-react';

interface StackSidebarProps {
  selectedStack: Technology[];
  onRemoveItem: (id: string) => void;
  onRemoveAll: () => void;
}

const StackSidebar: React.FC<StackSidebarProps> = ({
  selectedStack,
  onRemoveItem,
  onRemoveAll,
}) => {
  return (
    <aside className="bg-white rounded-2xl border border-gray-200/80 p-5 shadow-xs sticky top-24">
      {/* Header */}
      <div className="mb-4">
        <h2 className="text-base font-bold text-gray-900">Your Stack</h2>
        <p className="text-xs text-gray-500 mt-0.5">
          {selectedStack.length} Technology Selected
        </p>
      </div>

      {/* Conditional Rendering: Empty vs Selected Items */}
      {selectedStack.length === 0 ? (
        <div className="border border-dashed border-gray-200 rounded-xl p-8 text-center my-2">
          <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-2.5 text-gray-400">
            <Layers size={20} />
          </div>
          <p className="text-xs font-medium text-gray-600">
            Your stack is empty
          </p>
          <p className="text-[11px] text-gray-400 mt-1">
            Click "Add to Stack" on any technology card to start building.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {selectedStack.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-xl border border-gray-200/90 bg-gray-50/40 hover:bg-white transition"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={item.icon}
                    alt={item.name}
                    className="w-6 h-6 object-contain"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-gray-500">{item.category}</p>
                  </div>
                </div>

                <button
                  onClick={() => onRemoveItem(item.id)}
                  title={`Remove ${item.name}`}
                  className="text-gray-400 hover:text-rose-500 p-1 rounded-md hover:bg-rose-50 transition cursor-pointer"
                >
                  <X size={15} />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={onRemoveAll}
            className="w-full mt-4 py-2 px-4 rounded-lg border border-rose-200 text-rose-600 text-xs font-semibold hover:bg-rose-50 transition cursor-pointer"
          >
            Remove All
          </button>
        </>
      )}
    </aside>
  );
};

export default StackSidebar;