/**
 * app.js - فایل اصلی برنامه
 * 
 * مسئولیت‌ها:
 * 1. رندر کردن صفحه در DOM
 * 2. ساختار اصلی صفحه
 * 3. صدا زدن کامپوننت‌ها
 */

import generateElement from "./generateElement.js";
import preLoader from "./components/preLoader.js";
import header from "./components/header.js";
import mobileNavigationMenu from "./components/mobileNavigationMenu.js";
import navigationMenu from "./components/navigationMenu.js";
import profileCard from "./components/profileCard.js";
import socialSidebar from "./components/socialSidebar.js";
import aboutSection from "./components/aboutSection.js"
import resumeSection from "./components/resumeSection.js";
import portfolioSection from "./components/portfolioSection.js";
import services from "./components/services.js";
import testimonialsSection from "./components/testimonials.js";
import blogSection from "./components/blogSection.js"
import contactSection from "./components/contactSection.js";
import footerButton from "./components/footerButton.js";

// ========== تابع رندر ساده ==========
function render(root, child) {
	root.appendChild(child);
}

// ========== تابع اصلی (ساختار صفحه) ==========
function main() {
	return generateElement("main", { class: "dark" },
		generateElement("div", { class: "iknow_tm_all_wrap", "data-magic-cursor": "show", "data-animation-in": "zoomIn", "data-animation-out": "zoomOut" },
			// مودال
			generateElement("div", { class: "iknow_tm_modalbox" },
				generateElement("div", { class: "box_inner" },
					generateElement("div", { class: "close" },
						generateElement("a", { href: "#" },
							generateElement("img", { class: "svg", src: "images/svg/cancel.svg", alt: "" })
						)
					),
					generateElement("div", { class: "description_wrap" })
				)
			),
			// افکت موس
			generateElement("div", { class: "mouse-cursor cursor-outer" }),
			generateElement("div", { class: "mouse-cursor cursor-inner" }),

			// محتوای اصلی
			generateElement("div", { class: "iknow_tm_extra_demo_2" },
				generateElement("span", { class: "top_shape" }),
				generateElement("span", { class: "bottom_shape" }),
				generateElement("div", { class: "iknow_tm_fixed_background", "data-img-url": "images/hero/5.jpg" }),
				preLoader(),
				header(),
				mobileNavigationMenu(),
				generateElement("div", { class: "iknow_tm_mainpart_new_2" },
					socialSidebar(),
					navigationMenu(),
					profileCard(),
					aboutSection(),
					resumeSection(),
					portfolioSection(),
					services(),
					testimonialsSection(),
					blogSection(),
					contactSection(),
					footerButton()
				)
			)
		)
	);
}

// ========== اجرای برنامه ==========
document.addEventListener("DOMContentLoaded", () => {
	const root = document.getElementById("root");
	if (root) {
		root.appendChild(main());  // بدون نیاز به render جداگانه
	}
});