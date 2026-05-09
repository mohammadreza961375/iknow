import generateElement from "../generateElement.js";

function preLoader() {
	const preLoad = generateElement(
		"div",
		{ id: "preloader" },
		generateElement("div", { class: "loader_line" })
	);
	return preLoad;
}

export default preLoader;