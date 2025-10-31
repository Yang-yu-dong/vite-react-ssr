import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { createStaticRouter, StaticRouterProvider, createStaticHandler } from 'react-router'
import { Readable } from 'stream';
import routes from './routes/index'

// 构造Request
function createFetchRequest(req) {
	let origin = `${req.protocol}://${req.get('host')}`;
	let url = new URL(req.originalUrl || req.url, origin);
	let body;
	if (req.method !== 'GET' && req.method !== 'HEAD') {
		body = Readable.toWeb(req);
	}
	let headers = new Headers();
	for (let [key, value] of Object.entries(req.headers)) {
		if (Array.isArray(value)) {
			value.forEach(v => headers.append(key, v));
		} else {
			headers.set(key, value);
		}
	}

	return new Request(url.href, {
		method: req.method,
		headers: headers,
		body: body,
	});
}

const handler = createStaticHandler(routes)

export const render = async (req) => {
	const request = createFetchRequest(req)
	const context = await handler.query(request)
	if (context instanceof Response) {
		return context;
	}
	const router = createStaticRouter(handler.dataRoutes, context)
	return new Promise(function (resolve, reject) {
		const stream = renderToPipeableStream(
			<html lang="zh">
				<head>
					<meta charSet="UTF-8"></meta>
					<link rel="icon" href="/vite.svg" />
					<script type="module" dangerouslySetInnerHTML={{
						__html: `import {injectIntoGlobalHook} from "/@react-refresh";
						injectIntoGlobalHook(window);
						window.$RefreshReg$ = () => { };
						window.$RefreshSig$ = () => (type) => type;`
					}}></script>

					<script type="module" src="/@vite/client"></script>
				</head>
				<body>
					<div id="root">
						<StrictMode>
							<StaticRouterProvider router={router} context={context}></StaticRouterProvider>
						</StrictMode>
					</div>
				</body>
			</html >,
			{
				bootstrapModules: ['/src/main.jsx'],
				onShellReady() {
					resolve(stream)
				},
				onShellError(error) {
					reject(error)
				},
				onAllReady() {
					console.log('All content is ready');
				}
			}
		)
	})

}
