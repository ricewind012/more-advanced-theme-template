import fs from "node:fs";
import postcssFunctions from "postcss-functions";
import postcssSassParser from "postcss-scss";
import postcssSassPlugin from "@csstools/postcss-sass";
import {
	appendImportantPlugin,
	selectorReplacementPlugin,
} from "@web-app-class-maps/postcss-plugins";

const result = fs.readFileSync("steam_version").toString();
const getSteamVersion = () => `"${result}"`;

/** @type {import("postcss-load-config").Config} */
export default {
	map: false,
	parser: postcssSassParser,
	plugins: [
		postcssSassPlugin({
			silenceDeprecations: ["legacy-js-api"],
		}),
		postcssFunctions({
			functions: {
				"steam-version": getSteamVersion,
			},
		}),
		appendImportantPlugin({
			filter: [/^:root/],
		}),
		selectorReplacementPlugin({
			ignore: ["steam/client/library"],
			// ignore: (filePath) => {
			// 	filePath = path.relative("src", filePath);
			// 	return filePath.startsWith("steam/client/library");
			// },
		}),
	],
};
