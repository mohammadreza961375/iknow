import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function services() {
    const serviceItems = siteData.services.list.map(service =>
        generateElement("li", null,
            generateElement("div", { class: "list_inner" },
                generateElement("span", { class: "icon" },
                    generateElement("img", { class: "svg", src: "images/svg/" + service.icon, alt: "" })
                ),
                generateElement("h3", { class: "title" }, service.title),
                generateElement("p", { class: "text" }, service.text),
                generateElement("a", { class: "iknow_tm_full_link", href: "#" }),
                generateElement("div", { class: "hidden_content" },
                    generateElement("div", { class: "service_informations" },
                        generateElement("div", { class: "image" },
                            generateElement("img", { src: "images/thumbs/4-2.jpg", alt: "" }),
                            generateElement("div", { class: "main", "data-img-url": "images/service/" + service.img })
                        ),
                        generateElement("div", { class: "description" },
                            generateElement("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است."),
                            generateElement("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.")
                        )
                    )
                )
            )
        )
    );

    const serviceElement = generateElement("div", {
        class: "iknow_tm_section_new",
        id: "service"
    },
        generateElement("div", { class: "iknow_tm_services" },
            generateElement("div", { class: "iknow_tm_main_title" },
                generateElement("span", null, siteData.services.title),
                generateElement("h3", null, siteData.services.subtitle)
            ),
            generateElement("div", { class: "service_list" },
                generateElement("ul", null, ...serviceItems)
            )
        )
    );
    return serviceElement;
}

export default services;