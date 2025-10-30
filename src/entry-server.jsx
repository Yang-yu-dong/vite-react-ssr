import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router'
import App from './App'

export const render = async (url) => {
	return new Promise(function (resolve, reject) {
		const stream = renderToPipeableStream(
			<html lang="zh">
				<head>
					<meta charSet="UTF-8"></meta>
					<link rel="icon" href="/vite.svg" />
					{/* <script type="module" dangerouslySetInnerHTML={{
						__html: `import {injectIntoGlobalHook} from "/@react-refresh";
						injectIntoGlobalHook(window);
						window.$RefreshReg$ = () => { };
						window.$RefreshSig$ = () => (type) => type;`
					}}></script>

					<script type="module" src="/@vite/client"></script> */}
				</head>
				<body>
					<div id="root">
						<StrictMode>
							<StaticRouter location={url}>
								<App />
							</StaticRouter>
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
