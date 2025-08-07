const REGULAR: string = [
    'background: blue',
    'color: white',
].join(';');

const SUCCESS: string = [
    'background: green',
    'color: white',
].join(';');

const STARTED: string = [
    'background: darkorange',
    'color: white',
].join(';');

const FAILURE: string = [
    'background: red',
    'color: white',
].join(';');

const createLogger = (active: boolean = true) => (store: any) => (next: any) => (action: any) => {
    if (!active) {
        return next(action);
    }
    const prevState = store.getState();
    const result = next(action);
    const nextState = store.getState();
    logGroupCollapsed(`%c ${action.type} `, determineStyle(action));
    logInfo('%cprev state', 'color: darkorange', prevState);
    logInfo('%caction payload', 'color: blue', action.payload);
    logInfo('%cnext state', 'color: darkgreen', nextState);
    logGroupEnd();
    return result;
};

export default createLogger;

function logGroupCollapsed(...args: any[]): void {
    if (typeof window !== 'undefined') {
        const logFunction = typeof console.groupCollapsed === 'function' ? console.groupCollapsed : console.info;
        logFunction(...args);
    }
}

function logGroupEnd(...args: any[]): void {
    const logFunction = typeof console.groupEnd === 'function' ? console.groupEnd : console.info;
    logFunction(...args);
}

function logInfo(...args: any[]): void {
    if (typeof window !== 'undefined') {
        console.info(...args);
    }
}

function determineStyle(action: any): string {
    if (!action.meta) {
        return REGULAR;
    }

    if (action.type.indexOf('_COMPLETED') > -1) {
        return SUCCESS;
    }

    if (action.type.indexOf('_FAILED') > -1) {
        return FAILURE;
    }

    return STARTED;
}