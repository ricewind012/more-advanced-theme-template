import { readFile } from "node:fs/promises";
import postcssFunctions from "postcss-functions";
import postcssSassParser from "postcss-scss";
import postcssSassPlugin from "@csstools/postcss-sass";
import {
	appendImportantPlugin,
	selectorReplacementPlugin,
} from "web-app-class-maps/postcss-plugins";

const result = await readFile("steam_version", "utf8");
const getSteamVersion = () => `"${result}"`;

const functions = {
	"steam-version": getSteamVersion,
};

/** @type {import("postcss-load-config").Config} */
export default {
	map: false,
	parser: postcssSassParser,
	plugins: [
		postcssSassPlugin({
			silenceDeprecations: ["legacy-js-api"],
		}),
		postcssFunctions({ functions }),
		appendImportantPlugin({
			filter: [/^:root/],
		}),
		selectorReplacementPlugin({
			ignore: ["steam/client/library"],
		}),
	],
};
