import React from "react";
import App from "../App/App";
import Home from "../App/Home";
import NotFound from "../App/NotFound";


type FetchingMethod = (params: {
    dispatch: any; // The dispatch function from Redux or other state management
    match: any; // The match object for the route
    location: string; // The URL of the current request
    path: string; // The current path
    query: any; // The query parameters from the request
    origin: string; // The origin of the request (e.g., full URL)
}) => Promise<any>;

export type FetchableComponent = React.ComponentType<any> & { fetching?: FetchingMethod,  preload?: Function,  render?: ((props: any) => React.ReactNode); }

// Define the Route type with component as required, path and reloadable as optional
type Route = {
    path?: string; // Optional, not all routes need a path
    component: FetchableComponent; // This is required
    exact?: boolean;
    reloadable?: boolean; // Optional
};

// Define the AppRoute type to be the root route with its own child routes
export type AppRoute = {
    component: FetchableComponent;
    routes: Route[]; // Nested routes
    render?: ((props: any) => React.ReactNode);
};

const routes: AppRoute[] = [
    {
        // @ts-ignore
        component: App,
        routes: [
            {
                path: "/",
                component: Home,
                exact: true,
                reloadable: true,
            },
            {
                component: NotFound, // No path, still valid because it's a fallback
                reloadable: true, // Optionally adding reloadable
            }
        ]
    }
];

export default routes;
