import { createBrowserRouter } from 'react-router-dom';
import { Layout } from '../components/Layout';
import React from 'react';
import BoardPage from '../pages/BoardPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: React.createElement(Layout),
    children: [
      {
        index: true,
        element: React.createElement(BoardPage),
      },
    ],
  },
]);
