import generateElement from "../generateElement.js";
import { siteData } from "../config.js";

function resumeSection() {
    // تحصیلات
    const educationItems = siteData.resume.educations.map(edu =>
        generateElement("li", null,
            generateElement("div", { class: "list_inner" },
                generateElement("div", { class: "short" },
                    generateElement("div", { class: "job" },
                        generateElement("h3", null, edu.title),
                        generateElement("span", null, edu.university)
                    ),
                    generateElement("div", { class: "year" },
                        generateElement("span", null, edu.year)
                    )
                ),
                generateElement("div", { class: "text" },
                    generateElement("p", null, edu.text)
                )
            )
        )
    );

    // تجربیات
    const experienceItems = siteData.resume.experiences.map(exp =>
        generateElement("li", null,
            generateElement("div", { class: "list_inner" },
                generateElement("div", { class: "short" },
                    generateElement("div", { class: "job" },
                        generateElement("h3", null, exp.title),
                        generateElement("span", null, exp.company)
                    ),
                    generateElement("div", { class: "year" },
                        generateElement("span", null, exp.year)
                    )
                ),
                generateElement("div", { class: "text" },
                    generateElement("p", null, exp.text)
                )
            )
        )
    );

    // مهارت‌های شخصی
    const personalSkillItems = siteData.resume.personalSkills.map(skill =>
        generateElement("div", { class: "progress_inner", "data-value": skill.value },
            generateElement("span", null,
                generateElement("span", { class: "label" }, skill.name),
                generateElement("span", { class: "number" }, skill.value + "%")
            ),
            generateElement("div", { class: "background" },
                generateElement("div", { class: "bar" },
                    generateElement("div", { class: "bar_in" })
                )
            )
        )
    );

    // مهارت‌های نرم‌افزاری
    const softwareSkillItems = siteData.resume.softwareSkills.map(skill =>
        generateElement("li", null,
            generateElement("div", { class: "list_inner" },
                generateElement("div", { class: "myCircle", "data-value": skill.value }),
                generateElement("div", { class: "title" },
                    generateElement("h3", null, skill.name)
                )
            )
        )
    );

    const resume = generateElement("div", {
        class: "iknow_tm_section_new",
        id: "resume"
    },
        generateElement("div", { class: "iknow_tm_resume" },
            generateElement("div", { class: "iknow_tm_main_title" },
                generateElement("span", null, siteData.resume.title),
                generateElement("h3", null, siteData.resume.subtitle)
            ),
            generateElement("div", { class: "resume_inner" },
                generateElement("div", { class: "left" },
                    generateElement("div", { class: "info_list" },
                        generateElement("div", { class: "iknow_tm_resume_title" },
                            generateElement("h3", null, "تحصیلات"),
                            generateElement("span", { class: "shape" })
                        ),
                        generateElement("ul", null, ...educationItems)
                    ),
                    generateElement("div", { class: "info_list" },
                        generateElement("div", { class: "iknow_tm_resume_title" },
                            generateElement("h3", null, "تجربه"),
                            generateElement("span", { class: "shape" })
                        ),
                        generateElement("ul", null, ...experienceItems)
                    )
                ),
                generateElement("div", { class: "right" },
                    generateElement("div", { class: "skills_list" },
                        generateElement("div", { class: "iknow_tm_resume_title" },
                            generateElement("h3", null, "مهارت های شخصی"),
                            generateElement("span", { class: "shape" })
                        ),
                        generateElement("div", { class: "personal" },
                            generateElement("div", { class: "dodo_progress" }, ...personalSkillItems)
                        ),
                        generateElement("div", { class: "skills_list" },
                            generateElement("div", { class: "iknow_tm_resume_title" },
                                generateElement("h3", null, "مهارت های نرم افزار"),
                                generateElement("span", { class: "shape" })
                            ),
                            generateElement("div", { class: "software" },
                                generateElement("div", { class: "circular_progress_bar" },
                                    generateElement("ul", null, ...softwareSkillItems)
                                )
                            )
                        )
                    )
                )
            )
        )
    );
    return resume;
}

export default resumeSection;