import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function contactSection() {
    // آیتم‌های اطلاعات تماس
    const contactInfoItems = siteData.contact.info.map(info => {
        let valueElement;
        if (info.isLink) {
            valueElement = generateElement("a", { href: info.linkUrl || "#" }, info.value);
        } else {
            valueElement = info.value;
        }

        return generateElement("li", null,
            generateElement("div", { class: "list_inner" },
                generateElement("span", { class: "icon" },
                    generateElement("img", { class: "svg", src: "images/svg/" + info.icon, alt: "" })
                ),
                generateElement("div", { class: "short" },
                    generateElement("h3", null, info.title),
                    generateElement("span", null, valueElement)
                )
            )
        );
    });

    // فیلدهای فرم
    const formFields = siteData.contact.form.fields.map(field =>
        generateElement("li", null,
            generateElement("input", {
                id: field.id,
                type: field.type,
                placeholder: field.placeholder
            })
        )
    );

    const contactSection = generateElement("div", { class: "iknow_tm_section_new", id: "contact" },
        generateElement("div", { class: "iknow_tm_contact" },
            generateElement("div", { class: "iknow_tm_main_title" },
                generateElement("span", null, siteData.contact.title),
                generateElement("h3", null, siteData.contact.subtitle)
            ),
            generateElement("div", { class: "wrapper" },
                generateElement("div", { class: "left" },
                    generateElement("ul", null, ...contactInfoItems)
                ),
                generateElement("div", { class: "right" },
                    generateElement("div", { class: "fields" },
                        generateElement("form", {
                            action: siteData.contact.form.action,
                            method: siteData.contact.form.method,
                            class: "contact_form",
                            id: "contact_form",
                            autocomplete: "off"
                        },
                            generateElement("div", {
                                class: "returnmessage",
                                "data-success": siteData.contact.form.successMessage
                            }),
                            generateElement("div", { class: "empty_notice" },
                                generateElement("span", null, siteData.contact.form.emptyNotice)
                            ),
                            generateElement("div", { class: "input_list" },
                                generateElement("ul", null, ...formFields)
                            ),
                            generateElement("div", { class: "message_area" },
                                generateElement("textarea", {
                                    id: "message",
                                    placeholder: "پیام شما"
                                })
                            ),
                            generateElement("div", { class: "iknow_tm_button" },
                                generateElement("a", { id: "send_message", href: "#" }, siteData.contact.form.buttonText)
                            )
                        )
                    )
                )
            )
        )
    );
    return contactSection;
}

export default contactSection;