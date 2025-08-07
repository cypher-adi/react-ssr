import path from 'node:path';
import express, { type Request, type Response } from 'express';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { configureStore } from "../store/store";
import { Provider } from 'react-redux';
import { renderRoutes, matchRoutes } from "react-router-config";
import Routes, {type FetchableComponent} from "../routes/routes";

const app = express();
const port = 3000;
const workspace = process.cwd();

let preloadedState = {
    referrer: "",
};

app.use('/static', express.static(path.join(workspace, 'dist', 'static')));
app.use(express.static(path.join(workspace, 'public')));

app.use(async (req: Request, response: Response) => {
    const origin = req.protocol + "://" + req.get("host");
    const store = configureStore(preloadedState);

    let routeMatch = {};
    matchRoutes(Routes, req.path).forEach(({ route, match }) => {
        routeMatch = match;

        if (route.component && route.component.preload) {
            return route.component.preload().then((res: any) => res?.default || route.component);
        }

        if (route.render) {
            return Promise.resolve(route.render({}));
        }

        return Promise.resolve(null);
    });


    const actions =  matchRoutes(Routes, req.path)?.map((matchedRoute) => {
        const component = matchedRoute.route?.component as FetchableComponent | undefined;

        return component?.fetching
            ? component.fetching({
               ...store,
                match: routeMatch,
                location: req.originalUrl,
                path: req.path,
                query: req.query,
                origin,
            })
            : null;
    })


    await Promise.all(actions);

    const context : {url?: string} = {};

    const { pipe } = renderToPipeableStream(
        <html lang="en">
        <head>
            <title>React SSR App</title>
            <meta charSet="UTF-8" />
            <meta content="IE=edge" httpEquiv="X-UA-Compatible" />
            <meta content="width=device-width, initial-scale=1" name="viewport" />
            <meta name="language" content="en_US" />
            <meta httpEquiv="content-language" content="en_US" />
            <link rel="stylesheet" href={`/static/style.css`} />
        </head>
        <body>
        <script
            dangerouslySetInnerHTML={{
                __html: `window.__PRELOADED_STATE__ = ${JSON.stringify(preloadedState).replace(/</g, '\\u003c')};`
            }}
        />
        <base href="/" />
        <div id="app">
            <Provider store={store}>
                <StaticRouter location={req.url} context={context}>
                    <div>{renderRoutes(Routes)}</div>
                </StaticRouter>
            </Provider>
        </div>
        </body>
        </html>,
        {
            bootstrapModules: ["/static/index.js"],
            onShellReady() {
                if (context?.url) {
                    response.redirect(301, context?.url);
                    return;
                }

                response.setHeader('content-type', 'text/html');
                pipe(response);
            }
        }
    );
});

app.listen(port, () => {
    console.log(`[app] listening on port ${port}`);
});
