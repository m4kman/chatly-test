import { useEffect, useState } from 'react';

export const useSearch = (removeSearchText?: boolean) => {
  const [searchText, setSearchText] = useState('');

  const handleSearch = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSearchText(e.target.value);
  };

  useEffect(() => {
    if (removeSearchText) {
      setSearchText('');
    }
  }, [removeSearchText]);

  return {
    searchText,
    handleSearch,
  };
};
