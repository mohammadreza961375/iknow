import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function footerButton() {
	// ساخت لینک‌های فوتر با حلقه
	const footerLinks = siteData.footer.links.map(link =>
		generateElement("li", null,
			generateElement("a", { href: link.url }, link.name)
		)
	);

	const footerButton = generateElement(
		"div",
		{ class: "iknow_tm_copyright smaller onepage empty" },
		generateElement(
			"div",
			{ class: "inner" },
			generateElement(
				"div",
				{ class: "left" },
				generateElement(
					"p",
					null,
					siteData.footer.copyright,
					generateElement(
						"a",
						{ href: siteData.footer.authorLink, target: "_blank" },
						siteData.footer.authorName
					)
				)
			),
			generateElement(
				"div",
				{ class: "right" },
				generateElement("ul", null, ...footerLinks)
			)
		)
	);
	return footerButton;
}

export default footerButton;