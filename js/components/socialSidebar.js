import generateElement from "../generateElement.js";

function socialSidebar() {
    const socialLinks = [
        {
            icon: "/images/svg/social/facebook-2.svg",
            href: "#",
            name: "facebook"
        },
        {
            icon: "/images/svg/social/twitter-2.svg",
            href: "#",
            name: "twitter"
        },
        {
            icon: "/images/svg/social/youtube-3.svg",
            href: "#",
            name: "youtube"
        }
    ];

    const socialItems = socialLinks.map(link =>
        generateElement("li", null,
            generateElement("a", {
                href: link.href,
                class: "svg"
            },
                generateElement("img", {
                    src: link.icon,
                    alt: link.name,
                    class: "svg"
                })
            )
        )
    );

    const social = generateElement("div", { class: "social_list" },
        generateElement("ul", null, ...socialItems)
    );

    return social;
}

export default socialSidebar;