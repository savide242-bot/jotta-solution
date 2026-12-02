import React, { createContext, useContext, useState } from 'react';
import { INITIAL_PROJECTS } from '../data/companyData';

const ProjectContext = createContext();

export const ProjectProvider = ({ children }) => {
  const [projects] = useState(INITIAL_PROJECTS);

  const [lightboxData, setLightboxData] = useState({
    isOpen: false,
    images: [],
    currentIndex: 0,
    title: '',
    category: ''
  });

  const openLightbox = (images, startIndex = 0, title = '', category = '') => {
    const imgList = Array.isArray(images) ? images : [images];
    setLightboxData({
      isOpen: true,
      images: imgList,
      currentIndex: Math.max(0, Math.min(startIndex, imgList.length - 1)),
      title,
      category
    });
  };

  const closeLightbox = () => {
    setLightboxData(prev => ({ ...prev, isOpen: false }));
  };

  const setLightboxIndex = (index) => {
    setLightboxData(prev => ({
      ...prev,
      currentIndex: (index + prev.images.length) % prev.images.length
    }));
  };

  const nextLightboxImage = () => {
    setLightboxData(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex + 1) % prev.images.length
    }));
  };

  const prevLightboxImage = () => {
    setLightboxData(prev => ({
      ...prev,
      currentIndex: (prev.currentIndex - 1 + prev.images.length) % prev.images.length
    }));
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        lightboxData,
        openLightbox,
        closeLightbox,
        setLightboxIndex,
        nextLightboxImage,
        prevLightboxImage
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => useContext(ProjectContext);
