import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function mobileNavigationMenu() {
    const mobileMenuItems = siteData.mobileMenuItems.map(item =>
        generateElement("li", { class: item.name === "خانه" ? "current" : null },
            generateElement("a", { href: item.href }, item.name)
        )
    );

    const mobileNav = generateElement("div", {
        class: "iknow_tm_mobile_menu"
    },
        generateElement("div", { class: "mobile_menu_inner" },
            generateElement("div", { class: "mobile_in" },
                generateElement("div", { class: "logo" },
                    generateElement("a", { href: "#" },
                        generateElement("img", { src: siteData.logoLight },)
                    )
                ),
                generateElement("div", { class: "trigger" },
                    generateElement("div", { class: "hamburger hamburger--slider" },
                        generateElement("div", { class: "hamburger-box" },
                            generateElement("div", { class: "hamburger-inner" })
                        )
                    )
                )
            )
        ),
        generateElement("div", { class: "dropdown" },
            generateElement("div", { class: "dropdown_inner" },
                generateElement("ul", { class: "anchor_nav" }, ...mobileMenuItems)
            )
        )
    );
    return mobileNav;
}

export default mobileNavigationMenu;