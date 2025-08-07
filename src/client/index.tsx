import {hydrateRoot} from 'react-dom/client';
import { BrowserRouter } from "react-router-dom";
import {Provider} from "react-redux";
import {renderRoutes} from "react-router-config";
import Routes from "../routes/routes";
import {configureStore} from "../store/store";
import type {Store} from "redux";

const store : Store = configureStore((window as any).__PRELOADED_STATE__);
delete (window as any).__PRELOADED_STATE__; // Ensure preloaded state is removed after use
// Hydrate the pre-rendered #app element
hydrateRoot(
    document.getElementById('app') as HTMLElement,
    <Provider store={store}>
        <BrowserRouter>
            {renderRoutes(Routes)}
        </BrowserRouter>
    </Provider>
);