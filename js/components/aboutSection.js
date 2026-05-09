import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function aboutSection() {
    const aboutInfo = siteData.about.infoList;

    const infoListItems = aboutInfo.map(info =>
        generateElement("li", null,
            generateElement("h3", null, info.label),
            generateElement("span", null, info.value)
        )
    );

    const about = generateElement("div", {
        class: "iknow_tm_section_new",
        id: "about"
    },
        generateElement("div", { class: "iknow_tm_about" },
            generateElement("div", { class: "left" },
                generateElement("div", { class: "left_inner" },
                    generateElement("div", { class: "image" },
                        generateElement("img", { src: siteData.about.imageThumb }),
                        generateElement("div", {
                            class: "main",
                            "data-img-url": siteData.about.imageMain
                        })
                    ),
                    generateElement("div", { class: "details" },
                        generateElement("ul", null, ...infoListItems)
                    )
                )
            ),
            generateElement("div", { class: "right" },
                generateElement("div", { class: "iknow_tm_main_title" },
                    generateElement("span", null, siteData.about.title),
                    generateElement("h3", null, siteData.about.subtitle)
                ),
                generateElement("div", { class: "bigger_text" },
                    generateElement("p", null, siteData.about.bigText)
                ),
                generateElement("div", { class: "text" },
                    generateElement("p", null, siteData.about.description)
                ),
                generateElement("div", { class: "iknow_tm_button" },
                    generateElement("a", { href: siteData.cvLink }, "دانلود رزومه")
                )
            )
        )
    );
    return about;
}

export default aboutSection;