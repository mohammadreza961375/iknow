import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function testimonialsSection() {
    const testimonialItems = siteData.testimonials.list.map(item =>
        generateElement("div", { class: "list_inner" },
            generateElement("div", { class: "in" },
                generateElement("div", { class: "text" },
                    generateElement("p", null, item.text)
                ),
                generateElement("div", { class: "details" },
                    generateElement("div", { class: "left" },
                        generateElement("div", { class: "avatar" },
                            generateElement("div", { class: "main", "data-img-url": "images/testimonials/" + item.img })
                        ),
                        generateElement("div", { class: "info" },
                            generateElement("h3", null, item.name),
                            generateElement("span", null, item.job)
                        )
                    ),
                    generateElement("div", { class: "right" },
                        generateElement("img", { class: "svg", src: "images/svg/left-quote.svg", alt: "" })
                    )
                )
            )
        )
    );

    const testimonialsElement = generateElement("div", { class: "iknow_tm_section_new", id: "testimonials" },
        generateElement("div", { class: "iknow_tm_testimonials" },
            generateElement("div", { class: "iknow_tm_main_title" },
                generateElement("span", null, siteData.testimonials.title),
                generateElement("h3", null, siteData.testimonials.subtitle)
            ),
            generateElement("div", { class: "testimonials_list owl-carousel owl-theme" }, ...testimonialItems)
        )
    );
    return testimonialsElement;
}

export default testimonialsSection;