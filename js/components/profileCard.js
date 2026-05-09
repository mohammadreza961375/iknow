import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function profileCard() {
	const hero = generateElement(
		"div",
		{
			class: "iknow_tm_hero_fifth iknow_tm_section_new",
			id: "home",
		},
		generateElement(
			"div",
			{ class: "background" },
			generateElement("img", {
				class: "image",
				src: siteData.hero.backgroundImage,
				style: "width: 100%;height: 100%;"
			}),
			generateElement("div", { class: "overlay" })
		),
		generateElement(
			"div",
			{ class: "content" },
			generateElement(
				"div",
				{ class: "avatar" },
				generateElement("img", {
					class: "main",
					src: siteData.hero.avatarImage,
				})
			),
			generateElement(
				"div",
				{ class: "details" },
				generateElement("span", { class: "hero" }, siteData.hero.subtitle),
				generateElement("h3", { class: "name" }, siteData.hero.name),
				generateElement("p", { class: "text" }, siteData.hero.text),
				generateElement("img", { src: siteData.hero.signImage })
			)
		)
	);
	return hero;
}

export default profileCard;