
import React from "react";
import {renderRoutes} from 'react-router-config';
import "../store/ducks/toast/reducers";
import type {AppRoute} from "../routes/routes";
import {addToast} from "../store/ducks/toast/actions";
import type { Dispatch } from "redux"


export type AppComponent = React.ComponentType<{ route: { routes: AppRoute[] } }> & {
    fetching: ({ dispatch, match, location, path, query, origin }: { dispatch: Dispatch, match?: Record<string, any>, location?: string, path?: string, query?: Record<string, any>, origin?: string }) => void;
};
// App Component
const App: AppComponent = ({route}) => {
    return (
        <div>
            {renderRoutes(route.routes)}
        </div>
    );
};

App.fetching = ({dispatch}: { dispatch: Dispatch }) => {

    return [
        dispatch(addToast({
            message: "Fetching data...",
            type: "info",
        })),
    ];
};

export default App;
