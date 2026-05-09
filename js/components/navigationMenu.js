import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function navigationMenu() {
	const menuItems = siteData.menuItems.map((item, index) =>
		generateElement("li", { class: index === 0 ? "current" : null },
			generateElement("img", {
				class: "svg",
				src: "images/svg/" + item.icon
			}),
			generateElement("span", null, item.name),
			generateElement("a", {
				class: "iknow_tm_full_link",
				href: item.href
			})
		)
	);

	const navbar = generateElement("div", { class: "main_menu" },
		generateElement("ul", { class: "anchor_nav" }, ...menuItems)
	);
	return navbar;
}

export default navigationMenu;