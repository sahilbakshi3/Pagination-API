export const PAGE_SIZES = [5, 10, 20, 50];

export const TABLE_COLUMNS = {
  USERS: [
    { key: 'id', label: 'ID', sortable: true, width: 'w-16' },
    { key: 'name', label: 'Name', sortable: true, width: 'w-48' },
    { key: 'email', label: 'Email', sortable: true, width: 'w-64' },
    { key: 'phone', label: 'Phone', sortable: false, width: 'w-40' },
    { key: 'website', label: 'Website', sortable: false, width: 'w-32' }
  ]
};

export const MESSAGES = {
  NO_DATA: 'No data available',
  LOADING: 'Loading...',
  ERROR: 'Something went wrong. Please try again.',
  SEARCH_PLACEHOLDER: 'Search users...'
};