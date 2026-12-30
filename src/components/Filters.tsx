import React, { useState } from 'react';
import { ClearRefinements, RefinementList, type RefinementListProps } from 'react-instantsearch';
import { FaChevronDown } from 'react-icons/fa';

const refinementListClassNames: RefinementListProps['classNames'] = {
  list: 'mt-3 flex flex-col gap-2',
  label: 'flex cursor-pointer items-center gap-2 text-sm text-primary-dark hover:text-primary',
  checkbox: 'h-4 w-4 shrink-0 accent-primary',
  selectedItem: 'font-bold',
  count: 'ml-auto rounded-full bg-accent-lighter px-2 py-0.5 text-xs font-medium text-primary-dark',
  noRefinementRoot: 'mt-3 text-sm text-gray-darker',
};

const Chevron: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
  <FaChevronDown
    aria-hidden="true"
    className={`h-3 w-3 text-primary transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
  />
);

const FilterSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t py-4 last:pb-0">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between text-left text-sm font-bold text-primary-darker transition-colors hover:text-primary"
      >
        {title}
        <Chevron isOpen={isOpen} />
      </button>
      {isOpen && children}
    </div>
  );
};

const Filters: React.FC = () => {
  // Only affects small screens; the panel is always visible from `lg` up.
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  return (
    <aside className="self-start rounded-xl border bg-white p-5 shadow-sm">
      <h2 className="hidden text-lg font-bold text-primary-dark lg:block">Filters</h2>
      <button
        type="button"
        onClick={() => setIsPanelOpen(!isPanelOpen)}
        aria-expanded={isPanelOpen}
        className="flex w-full items-center justify-between text-lg font-bold text-primary-dark lg:hidden"
      >
        Filters
        <Chevron isOpen={isPanelOpen} />
      </button>

      <div className={`${isPanelOpen ? 'block' : 'hidden'} lg:block`}>
        <ClearRefinements
          classNames={{
            root: 'mb-4 mt-2',
            button: 'text-sm font-semibold text-primary hover:text-primary-dark hover:underline',
            disabledButton: 'cursor-not-allowed opacity-50',
          }}
          translations={{ resetButtonText: 'Clear all filters' }}
        />

        <FilterSection title="Category">
          <RefinementList
            attribute="Category"
            operator="or"
            sortBy={['name:asc']}
            classNames={refinementListClassNames}
          />
        </FilterSection>

        <FilterSection title="Tags">
          <RefinementList
            attribute="Tags"
            operator="or"
            limit={50}
            sortBy={['name:asc']}
            transformItems={(items) => items.filter(item => item.count >= 4)}
            classNames={refinementListClassNames}
          />
        </FilterSection>
      </div>
    </aside>
  );
};

export default Filters;
