import React from 'react';
import { Search } from 'lucide-react';

export const SearchFilterBar = ({
  searchValue,
  onSearchChange,
  placeholder = 'Search by name, ID, or keyword...',
  filterOptions = [], // [{ key: 'status', label: 'All Statuses', options: [{ value: 'active', label: 'Active' }] }]
  filters = {},
  onFilterChange,
  extraActions = null,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.75rem',
        marginBottom: '1.25rem',
      }}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '280px' }}>
        {/* Search Input */}
        <div style={{ position: 'relative', flex: 1, minWidth: '220px', maxWidth: '400px' }}>
          <Search
            size={16}
            style={{
              position: 'absolute',
              left: '0.85rem',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              pointerEvents: 'none',
            }}
          />
          <input
            type="text"
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={placeholder}
            className="form-input"
            style={{ paddingLeft: '2.4rem', height: '40px', fontSize: '0.875rem' }}
          />
        </div>

        {/* Filters */}
        {filterOptions.map((filter) => (
          <select
            key={filter.key}
            value={filters[filter.key] || ''}
            onChange={(e) => onFilterChange && onFilterChange(filter.key, e.target.value)}
            className="form-select"
            style={{
              width: 'auto',
              minWidth: '160px',
              height: '40px',
              fontSize: '0.875rem',
              color: filters[filter.key] ? 'var(--text-primary)' : 'var(--text-secondary)',
            }}
          >
            <option value="">{filter.label}</option>
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}
      </div>

      {extraActions && <div>{extraActions}</div>}
    </div>
  );
};

export default SearchFilterBar;
