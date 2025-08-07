import type {Middleware} from 'redux';
import {fetchData} from '../../utils/fetch';

const baseUrl = 'localhost:8081';

const apiService: Middleware = () => (next) => (action: any) => {
    const allCalls: Promise<any>[] = [];
    if (typeof action.CALL_API === 'undefined') {
        return next(action);
    }
    action.CALL_API.forEach((action: any) => {
        if (action !== null) {
            const {path, method = 'GET', body} = action.meta;
            if (method === 'LOCAL') {
                handleResponse(action.meta.response, action, next);
            } else {
                let url = `${baseUrl}${path}`;
                if (path.indexOf('http') !== -1) {
                    url = path;
                }
                allCalls.push(
                    fetchData(url, {method, body: JSON.stringify(body)}).then(
                        (res) => handleResponse(res, action, next),
                        (err) => handleErrors(err, action, next)
                    )
                );
            }
        }
    });

    return new Promise((resolve, reject) => {
        Promise.all(allCalls)
            .then((results: any[]) => {
                action.CALL_API.forEach((action: any, idx: number) => {
                    const cb = action.meta.success ? action.meta.success : false;
                    if (cb) {
                        const rs = cb(results[idx]);
                        const allChildCalls: Promise<any>[] = [];
                        rs.forEach((childAction: any) => {
                            const {path, method = 'GET', body} = childAction.meta;
                            const url = `${baseUrl}${path}`;
                            allChildCalls.push(
                                fetchData(url, {method, body: JSON.stringify(body)}).then(
                                    (res) => handleResponse(res, childAction, next),
                                    (err) => handleErrors(err, childAction, next)
                                )
                            );
                        });
                        return Promise.all(allChildCalls)
                            .then(() => {
                                resolve(allChildCalls);
                            })
                            .catch((ex) => {
                                reject(ex);
                            });
                    } else {
                        resolve(allCalls);
                    }
                });
            })
            .catch((ex) => {
                reject(ex);
            });
    });
};

export default apiService;

function handleErrors(err: any, action: any, next: any) {
    next({
        type: `${action.type}`,
        payload: err,
        meta: action.meta,
    });
    return Promise.reject(err);
}

function handleResponse(res: any, action: any, next: any) {
    try {
        if (res.error && res.error < 500 && res.error >= 400) {
            res = {
                code: res.error,
                message: 'Not Found',
                data: [],
                critical: action.meta.critical ? action.meta.critical : 0,
            };
        } else if (res.error && res.error >= 500) {
            res = {
                code: res.error,
                message: 'Internal server error',
                data: [],
                critical: action.meta.critical ? action.meta.critical : 0,
            };
        } else {
            res.critical = action.meta.critical ? action.meta.critical : 0;
        }

        next({
            type: `${action.type}`,
            payload: res,
            meta: action.meta,
        });
        return res;
    } catch (ex) {
        return ex;
    }
}