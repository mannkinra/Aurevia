import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

const STORAGE_KEY_REVIEWS = 'aurevia_bathinda_custom_reviews';

export const DataProvider = ({ children }) => {
  const [data, setData] = useState({
    destinations: [],
    eateries: [],
    activities: [],
    gallery: [],
    faqs: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [customReviews, setCustomReviews] = useState({});

  // Requirement 4 & 6: Fetch API + async/await inside useEffect
  useEffect(() => {
    let isMounted = true;

    const fetchBathindaData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('/data/data.json');
        if (!response.ok) {
          throw new Error(`Failed to load data (HTTP ${response.status})`);
        }
        
        const jsonData = await response.json();
        if (isMounted) {
          setData({
            destinations: jsonData.destinations || [],
            eateries: jsonData.eateries || [],
            activities: jsonData.activities || [],
            gallery: jsonData.gallery || [],
            faqs: jsonData.faqs || []
          });
          setLoading(false);
        }
      } catch (err) {
        console.error('Error fetching Bathinda data:', err);
        if (isMounted) {
          setError(err.message || 'Unable to fetch data from server');
          setLoading(false);
        }
      }
    };

    fetchBathindaData();

    // Load custom reviews from localStorage
    try {
      const savedReviews = localStorage.getItem(STORAGE_KEY_REVIEWS);
      if (savedReviews) {
        setCustomReviews(JSON.parse(savedReviews));
      }
    } catch (e) {
      console.warn('Unable to parse localStorage reviews:', e);
    }

    return () => {
      isMounted = false;
    };
  }, []);

  // Helpers with ES6+
  const getAllItems = () => {
    return [...data.destinations, ...data.eateries, ...data.activities];
  };

  const getItemById = (id) => {
    const all = getAllItems();
    return all.find(item => item.id === id) || null;
  };

  const addReview = (spotId, newReview) => {
    setCustomReviews(prev => {
      const updatedList = [newReview, ...(prev[spotId] || [])];
      const updatedMap = { ...prev, [spotId]: updatedList };
      try {
        localStorage.setItem(STORAGE_KEY_REVIEWS, JSON.stringify(updatedMap));
      } catch (e) {
        console.error('Error saving review to localStorage:', e);
      }
      return updatedMap;
    });
  };

  const getCustomReviews = (spotId) => {
    return customReviews[spotId] || [];
  };

  const value = {
    ...data,
    loading,
    error,
    getAllItems,
    getItemById,
    addReview,
    getCustomReviews
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
