import { createContext } from 'react';

// The current page's route, for components deep in a page (breadcrumbs, byline).
export const RouteContext = createContext(null);
