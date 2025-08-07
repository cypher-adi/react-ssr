import {applyMiddleware, createStore, compose, combineReducers} from 'redux';
import type {Reducer, Store} from 'redux';
import { thunk } from 'redux-thunk'
import reducerRegistry from './reducerRegistery';
import {apiService, createLogger} from './middlewares';

const combine = (reducers: Record<string, Reducer>, initialState?: Record<string, any>) => {
    const reducerNames = Object.keys(reducers);
    if (typeof initialState !== 'undefined') {
        Object.keys(initialState).forEach(item => {
            if (reducerNames.indexOf(item) === -1) {
                reducers[item] = ((state = null) => state) as Reducer;
            }
        });
    }
    return combineReducers(reducers);
};

export function configureStore(preloadedState?: Record<string, any>): Store {
    let composeEnhancers = compose;
    if (typeof window !== 'undefined' && (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) {
        composeEnhancers = (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
        preloadedState = (window as any).INITIAL_STATE || {};
        delete (window as any).INITIAL_STATE;
    }

    const rootReducer = combine(reducerRegistry.getReducers(), preloadedState);
    const store = createStore(
        rootReducer,
        preloadedState,
        composeEnhancers(
            applyMiddleware(
                apiService,
                thunk,
                createLogger(process.env.NODE_ENV !== 'production')
            ),
        ),
    );
    reducerRegistry.setChangeListener(reducers => {
        store.replaceReducer(combine(reducers, preloadedState));
    });

    //store.subscribe(()=> saveToLocalStorage(store.getState()))

    return store;
}