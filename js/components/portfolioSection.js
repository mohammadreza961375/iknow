import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function portfolioSection() {
    const filterItems = siteData.portfolio.filters.map(filter =>
        generateElement("li", null,
            generateElement("a", {
                href: "#",
                class: filter.class || "",
                "data-filter": filter.filter
            }, filter.name)
        )
    );

    // آیتم‌های پورتفولیو
    const portfolioItems = siteData.portfolio.items.map(item => {
        let iconSrc = "images/svg/social/";
        if (item.class === "vimeo") iconSrc += "vimeo.svg";
        else if (item.class === "youtube") iconSrc += "youtube-2.svg";
        else if (item.class === "soundcloud") iconSrc += "soundcloud.svg";
        else iconSrc = "images/svg/text.svg";

        return generateElement("li", { class: item.class },
            generateElement("div", { class: "list_inner" },
                generateElement("div", { class: "image" },
                    generateElement("img", { src: "images/thumbs/1-1.jpg", alt: "" }),
                    generateElement("div", { class: "main", "data-img-url": "images/portfolio/" + item.img })
                ),
                generateElement("div", { class: "overlay" }),
                generateElement("img", { class: "svg", src: iconSrc, alt: "" }),
                generateElement("div", { class: "details" },
                    generateElement("span", null, item.type),
                    generateElement("h3", null, item.title)
                ),
                generateElement("a", {
                    class: "iknow_tm_full_link " + item.popupClass,
                    href: item.url
                })
            )
        );
    });

    const portfolio = generateElement("div", {
        class: "iknow_tm_section_new",
        id: "portfolio"
    },
        generateElement("div", { class: "iknow_tm_portfolio" },
            generateElement("div", { class: "iknow_tm_main_title" },
                generateElement("span", null, siteData.portfolio.title),
                generateElement("h3", null, siteData.portfolio.subtitle)
            ),
            generateElement("div", { class: "portfolio_filter" },
                generateElement("ul", null, ...filterItems)
            ),
            generateElement("div", { class: "portfolio_list" },
                generateElement("ul", { class: "gallery_zoom" }, ...portfolioItems)
            )
        )
    );
    return portfolio;
}

export default portfolioSection;