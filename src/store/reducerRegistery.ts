export class ReducerRegistry {
    private emitChange: ((reducers: Record<string, any>) => void) | null;
    private reducers: Record<string, any>;

    constructor() {
        this.emitChange = null;
        this.reducers = {};
    }

    getReducers(): Record<string, any> {
        return {...this.reducers};
    }

    register(name: string, reducer: (state: any, action: any) => any): void {
        this.reducers = {...this.reducers, [name]: reducer};
        if (this.emitChange) {
            this.emitChange(this.getReducers());
        }
    }

    setChangeListener(listener: (reducers: Record<string, any>) => void): void {
        this.emitChange = listener;
    }
}

const reducerRegistry = new ReducerRegistry();
export default reducerRegistry;