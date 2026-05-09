import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function blogSection() {
    const blogItems = siteData.blog.posts.map(post =>
        generateElement("li", null,
            generateElement("div", { class: "list_inner" },
                generateElement("div", { class: "image" },
                    generateElement("img", { src: "images/thumbs/37-27.jpg", alt: "" }),
                    generateElement("div", { class: "main", "data-img-url": "images/news/" + post.img }),
                    generateElement("a", { class: "iknow_tm_full_link", href: "#" })
                ),
                generateElement("div", { class: "details" },
                    generateElement("span", { class: "category" },
                        generateElement("a", { href: "#" }, post.category)
                    ),
                    generateElement("h3", { class: "title" },
                        generateElement("a", { href: "#" }, post.title)
                    )
                ),
                generateElement("div", { class: "hidden_content" },
                    generateElement("div", { class: "news_informations" },
                        generateElement("div", { class: "text" },
                            generateElement("p", null, "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است. چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است.")
                        )
                    )
                )
            )
        )
    );

    const blogSection = generateElement("div", { class: "iknow_tm_section_new", id: "news" },
        generateElement("div", { class: "iknow_tm_news" },
            generateElement("div", { class: "iknow_tm_main_title" },
                generateElement("span", null, siteData.blog.title),
                generateElement("h3", null, siteData.blog.subtitle)
            ),
            generateElement("div", { class: "news_list" },
                generateElement("ul", null, ...blogItems)
            )
        )
    );
    return blogSection;
}

export default blogSection;